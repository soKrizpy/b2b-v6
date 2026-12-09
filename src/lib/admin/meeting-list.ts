import "server-only";
import {createSupabaseAdminClient} from "@/lib/supabase/admin";
export type AdminMeetingListItem={id:number;title:string;meetingDate:string;completionStatus:string|null;durationMinutes:number;version:number;finalizedAt:string|null;finalizedByName:string|null;finalizationNote:string;cancelledAt:string|null;cancelledByName:string|null;cancellationReason:string|null;tutorName:string;students:Array<{id:string;meetingStudentId:number;name:string;attendanceStatus:string;attendanceRecordedAt:string|null}>};
export type AdminMeetingFilters={page?:number;status?:string;search?:string;from?:string;to?:string};
export type AdminMeetingPage={meetings:AdminMeetingListItem[];total:number;page:number;pageSize:number};
const STATUSES=new Set(["scheduled","selesai","terlewat","cancelled"]);
const validDate=(v?:string)=>Boolean(v&&/^\\d{4}-\\d{2}-\\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v)));
export async function listAdminMeetings(filters:AdminMeetingFilters={}):Promise<AdminMeetingPage>{
 const admin=createSupabaseAdminClient(),pageSize=20,page=Number.isSafeInteger(filters.page)&&Number(filters.page)>0?Math.min(Number(filters.page),10000):1;
 const status=filters.status&&STATUSES.has(filters.status)?filters.status:"";
 const search=(filters.search??"").replace(/[^\\p{L}\\p{N} _-]/gu,"").trim().slice(0,60);
 let query=admin.from("meetings").select("id,title,meeting_date,completion_status,teacher_id,duration_minutes,version,finalized_at,finalized_by,finalization_note,cancelled_at,cancelled_by,cancellation_reason",{count:"exact"})
 .is("deleted_at",null).order("meeting_date",{ascending:false}).order("id",{ascending:false});
 if(status)query=query.eq("completion_status",status);
 if(search){const numeric=/^\\d+$/.test(search)?Number(search):null;query=numeric&&Number.isSafeInteger(numeric)?query.or(`title.ilike.%${search}%,id.eq.${numeric}`):query.ilike("title",`%${search}%`);}
 if(validDate(filters.from))query=query.gte("meeting_date",`${filters.from}T00:00:00+07:00`);
 if(validDate(filters.to))query=query.lte("meeting_date",`${filters.to}T23:59:59.999+07:00`);
 const start=(page-1)*pageSize;
 const {data:meetings,error,count}=await query.range(start,start+pageSize-1);
 if(error)throw new Error("Unable to load meeting operations.");
 if(!meetings?.length)return {meetings:[],total:count??0,page,pageSize};
 const ids=meetings.map(m=>m.id);
 const {data:attendance,error:attendanceError}=await admin.from("meeting_students").select("id,meeting_id,student_id,attendance_status,attendance_recorded_at").in("meeting_id",ids).limit(500);
 if(attendanceError)throw new Error("Unable to load meeting attendance.");
 const profileIds=Array.from(new Set([...meetings.flatMap(m=>[m.teacher_id,m.finalized_by,m.cancelled_by].filter((id):id is string=>Boolean(id))),(attendance??[]).map(r=>r.student_id)]));
 const {data:profiles,error:profilesError}=profileIds.length?await admin.from("profiles").select("id,full_name,role").in("id",profileIds):{data:[],error:null};
 if(profilesError)throw new Error("Unable to load meeting participants.");
 const names=new Map((profiles??[]).map(p=>[p.id,p.full_name?.trim()||"Nama belum tersedia"]));
 const byMeeting=new Map<number,NonNullable<typeof attendance>>();
 for(const row of attendance??[]){const rows=byMeeting.get(row.meeting_id)??[];rows.push(row);byMeeting.set(row.meeting_id,rows);}
 const mapped=meetings.map(m=>({id:m.id,title:m.title,meetingDate:m.meeting_date,completionStatus:m.completion_status,durationMinutes:m.duration_minutes,version:m.version,finalizedAt:m.finalized_at,finalizedByName:m.finalized_by?names.get(m.finalized_by)??"Akun Admin tidak ditemukan":null,finalizationNote:m.finalization_note??"",cancelledAt:m.cancelled_at,cancelledByName:m.cancelled_by?names.get(m.cancelled_by)??"Akun Admin tidak ditemukan":null,cancellationReason:m.cancellation_reason,tutorName:m.teacher_id?names.get(m.teacher_id)??"Tutor tidak ditemukan":"Tutor belum ditetapkan",students:(byMeeting.get(m.id)??[]).map(r=>({id:r.student_id,meetingStudentId:r.id,name:names.get(r.student_id)??"Siswa tidak ditemukan",attendanceStatus:r.attendance_status,attendanceRecordedAt:r.attendance_recorded_at}))}));
 return {meetings:mapped,total:count??mapped.length,page,pageSize};
}
