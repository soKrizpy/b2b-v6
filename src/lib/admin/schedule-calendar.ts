import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
export type SchedulePerson = { id: string; name: string };
export type ScheduleCalendarEvent = { id:number;title:string;meetingDate:string;durationMinutes:number;teacherId:string|null;tutorName:string;studentIds:string[];studentNames:string[];status:string|null;version:number;hasAttendance:boolean };
function validMonth(value:string){return /^\d{4}-(0[1-9]|1[0-2])$/.test(value);}
export async function getAdminScheduleCalendar(month:string){
 if(!validMonth(month))throw new Error("Invalid calendar month.");
 const [year,monthNumber]=month.split("-").map(Number);
 const from=new Date(Date.UTC(year,monthNumber-1,1)-7*60*60*1000).toISOString();
 const to=new Date(Date.UTC(year,monthNumber,1)-7*60*60*1000).toISOString();
 const admin=createSupabaseAdminClient();
 const [meetingsResult,peopleResult]=await Promise.all([
  admin.from("meetings").select("id,title,meeting_date,duration_minutes,teacher_id,completion_status,version").is("deleted_at",null).gte("meeting_date",from).lt("meeting_date",to).order("meeting_date",{ascending:true}).limit(500),
  admin.from("profiles").select("id,full_name,role").in("role",["teacher","student"]).order("full_name",{ascending:true}),
 ]);
 if(meetingsResult.error||!meetingsResult.data)throw new Error("Unable to load calendar meetings.");
 if(peopleResult.error||!peopleResult.data)throw new Error("Unable to load calendar participants.");
 const tutors=peopleResult.data.filter(p=>p.role==="teacher").map(p=>({id:p.id,name:p.full_name?.trim()||"Tutor tanpa nama"}));
 const students=peopleResult.data.filter(p=>p.role==="student").map(p=>({id:p.id,name:p.full_name?.trim()||"Siswa tanpa nama"}));
 const ids=meetingsResult.data.map(m=>m.id);
 const [links,attendance]=ids.length?await Promise.all([
  admin.from("meeting_students").select("meeting_id,student_id").in("meeting_id",ids),
  admin.from("meeting_students").select("meeting_id,attendance_recorded_at").in("meeting_id",ids).not("attendance_recorded_at","is",null),
 ]):[{data:[],error:null},{data:[],error:null}];
 if(links.error||attendance.error)throw new Error("Unable to load calendar participants.");
 const names=new Map(peopleResult.data.map(p=>[p.id,p.full_name?.trim()||"Nama belum tersedia"]));
 const byMeeting=new Map<number,string[]>();
 for(const row of links.data??[]){const list=byMeeting.get(row.meeting_id)??[];list.push(row.student_id);byMeeting.set(row.meeting_id,list);}
 const withAttendance=new Set((attendance.data??[]).map(row=>row.meeting_id));
 const events:ScheduleCalendarEvent[]=meetingsResult.data.map(m=>{const studentIds=byMeeting.get(m.id)??[];return{id:m.id,title:m.title,meetingDate:m.meeting_date,durationMinutes:m.duration_minutes,teacherId:m.teacher_id,tutorName:m.teacher_id?names.get(m.teacher_id)??"Tutor tidak ditemukan":"Belum ditentukan",studentIds,studentNames:studentIds.map(id=>names.get(id)??"Siswa tidak ditemukan"),status:m.completion_status,version:m.version,hasAttendance:withAttendance.has(m.id)};});
 return {events,tutors,students};
}
