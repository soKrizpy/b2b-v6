import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type EditableInvoiceSession = { meetingId:number; sessionNumber:number|null; sessionDate:string|null; description:string };
export type BillingInvoice = {
 id:string;studentId:string|null;studentName:string;monthYear:string;status:string|null;
 totalMeetings:number;attendedMeetings:number;pricePerMeeting:number;totalAmount:number;
 discountAmount:number;additionalCharges:number;adjustmentNote:string;
 createdAt:string;issuedAt:string|null;paidAt:string|null;
 createdByName:string|null;updatedByName:string|null;issuedByName:string|null;
 itemCount:number;items:Array<{meetingId:number|null;description:string;sessionDate:string|null;amount:number}>;
 editableSessions:EditableInvoiceSession[];
 paymentCount:number;recordedPaymentAmount:number;latestPaymentAt:string|null;
 reconciliation:"none"|"paid_without_records"|"paid_under_recorded"|"fully_recorded_unpaid"|"overpaid";
 reportPublished:boolean;
};
export function getBillingReconciliation(status:string|null,totalAmount:number,recordedPaymentAmount:number,paymentCount:number,paidAt:string|null=null):BillingInvoice["reconciliation"]{
 if(status==="paid"&&paymentCount===0&&!paidAt)return "paid_without_records";
 if(status==="paid"&&paymentCount===0&&paidAt)return "none";
 if(recordedPaymentAmount>totalAmount)return "overpaid";
 if(status==="paid"&&recordedPaymentAmount<totalAmount)return "paid_under_recorded";
 if(recordedPaymentAmount>=totalAmount&&totalAmount>0&&status!=="paid")return "fully_recorded_unpaid";
 return "none";
}
export async function getBillingWorkspace():Promise<{invoices:BillingInvoice[];summary:{total:number;draft:number;sent:number;paid:number;payments:number;needsReview:number}}>{
 const admin=createSupabaseAdminClient();
 const {data:rows,error}=await admin.from("invoices")
  .select("id,student_id,month_year,status,total_meetings,attended_meetings,price_per_meeting,total_amount,discount_amount,additional_charges,adjustment_note,created_at,issued_at,paid_at,created_by,updated_by,issued_by")
  .order("month_year",{ascending:false}).order("created_at",{ascending:false}).limit(100);
 if(error||!rows)throw new Error("Unable to load billing workspace.");
 if(!rows.length)return {invoices:[],summary:{total:0,draft:0,sent:0,paid:0,payments:0,needsReview:0}};
 const ids=rows.map(x=>x.id);
 const studentIds=Array.from(new Set(rows.map(x=>x.student_id).filter((x):x is string=>Boolean(x))));
 const periods=Array.from(new Set(rows.map(x=>x.month_year)));
 const actorIds=rows.flatMap(x=>[x.created_by,x.updated_by,x.issued_by]).filter((x):x is string=>Boolean(x));
 const profileIds=Array.from(new Set([...studentIds,...actorIds]));
 const draftRows=rows.filter(x=>x.status==="draft"&&x.student_id);
 const draftStudentIds=Array.from(new Set(draftRows.map(x=>x.student_id).filter((x):x is string=>Boolean(x))));
 const draftPeriods=Array.from(new Set(draftRows.map(x=>x.month_year))).sort();
 const [itemsResult,paymentsResult,profilesResult,reportsResult,attendanceResult]=await Promise.all([
  admin.from("invoice_items").select("invoice_id,meeting_id,description,session_date,amount").in("invoice_id",ids).order("session_date",{ascending:true}).limit(500),
  admin.from("invoice_payments").select("invoice_id,amount,paid_at").in("invoice_id",ids).order("paid_at",{ascending:false}).limit(500),
  profileIds.length?admin.from("profiles").select("id,full_name").in("id",profileIds):Promise.resolve({data:[],error:null}),
  studentIds.length?admin.from("monthly_evaluations").select("student_id,period").in("student_id",studentIds).in("period",periods).eq("status","published"):Promise.resolve({data:[],error:null}),
  draftStudentIds.length?admin.from("meeting_students").select("student_id,meeting_id,attendance_status").in("student_id",draftStudentIds).in("attendance_status",["hadir","telat"]).limit(2000):Promise.resolve({data:[],error:null}),
 ]);
 if(itemsResult.error||!itemsResult.data||paymentsResult.error||!paymentsResult.data||profilesResult.error||!profilesResult.data||reportsResult.error||!reportsResult.data||attendanceResult.error||!attendanceResult.data)throw new Error("Unable to load billing details.");
 const monthBoundary=(period:string,next=false)=>{const [year,month]=period.split("-").map(Number);return new Date(Date.UTC(year,month-1+(next?1:0),1)-7*60*60*1000).toISOString();};
 const meetingIds=Array.from(new Set(attendanceResult.data.map(x=>x.meeting_id)));
 const meetingStart=draftPeriods.length?monthBoundary(draftPeriods[0]):null;
 const meetingEnd=draftPeriods.length?monthBoundary(draftPeriods[draftPeriods.length-1],true):null;
 const meetingsResult=meetingIds.length&&meetingStart&&meetingEnd
  ?await admin.from("meetings").select("id,session_number,meeting_date,title,completion_status,deleted_at").in("id",meetingIds).eq("completion_status","selesai").is("deleted_at",null).gte("meeting_date",meetingStart).lt("meeting_date",meetingEnd).limit(2000)
  :{data:[],error:null};
 if(meetingsResult.error||!meetingsResult.data)throw new Error("Unable to load eligible invoice sessions.");
 const meetingsById=new Map(meetingsResult.data.map(m=>[m.id,m]));
 const sessionsByStudent=new Map<string,EditableInvoiceSession[]>();
 for(const attendance of attendanceResult.data){const meeting=meetingsById.get(attendance.meeting_id);if(!meeting||!meeting.meeting_date)continue;const list=sessionsByStudent.get(attendance.student_id)??[];if(!list.some(x=>x.meetingId===meeting.id))list.push({meetingId:meeting.id,sessionNumber:meeting.session_number,sessionDate:meeting.meeting_date,description:meeting.title?.trim()||"Sesi belajar"});sessionsByStudent.set(attendance.student_id,list);}
 for(const list of sessionsByStudent.values())list.sort((a,b)=>(a.sessionDate??"").localeCompare(b.sessionDate??""));
 const periodOf=(date:string)=>{const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit"}).formatToParts(new Date(date));return (parts.find(x=>x.type==="year")?.value??"")+"-"+(parts.find(x=>x.type==="month")?.value??"");};
 const names=new Map(profilesResult.data.map(p=>[p.id,p.full_name?.trim()||"Nama belum tersedia"]));
 const publishedReports=new Set(reportsResult.data.map(r=>r.student_id+":"+r.period));
 const itemsByInvoice=new Map<string,typeof itemsResult.data>();
 for(const item of itemsResult.data){const list=itemsByInvoice.get(item.invoice_id)??[];list.push(item);itemsByInvoice.set(item.invoice_id,list);}
 const paymentsByInvoice=new Map<string,typeof paymentsResult.data>();
 for(const payment of paymentsResult.data){const list=paymentsByInvoice.get(payment.invoice_id)??[];list.push(payment);paymentsByInvoice.set(payment.invoice_id,list);}
 const invoices:BillingInvoice[]=rows.map(row=>{
  const items=itemsByInvoice.get(row.id)??[];const payments=paymentsByInvoice.get(row.id)??[];
  const recordedPaymentAmount=payments.reduce((sum,p)=>sum+Number(p.amount||0),0);
  const reconciliation=getBillingReconciliation(row.status,Number(row.total_amount),recordedPaymentAmount,payments.length,row.paid_at);
  return {id:row.id,studentId:row.student_id,studentName:row.student_id?names.get(row.student_id)??"Profil siswa tidak ditemukan":"Siswa belum ditautkan",monthYear:row.month_year,status:row.status,totalMeetings:Number(row.total_meetings),attendedMeetings:Number(row.attended_meetings),pricePerMeeting:Number(row.price_per_meeting),totalAmount:Number(row.total_amount),discountAmount:Number(row.discount_amount),additionalCharges:Number(row.additional_charges),adjustmentNote:row.adjustment_note??"",createdAt:row.created_at,issuedAt:row.issued_at,paidAt:row.paid_at,createdByName:row.created_by?names.get(row.created_by)??"Akun tidak ditemukan":null,updatedByName:row.updated_by?names.get(row.updated_by)??"Akun tidak ditemukan":null,issuedByName:row.issued_by?names.get(row.issued_by)??"Akun tidak ditemukan":null,itemCount:items.length,items:items.map(i=>({meetingId:i.meeting_id,description:i.description,sessionDate:i.session_date,amount:Number(i.amount)})),editableSessions:row.status==="draft"&&row.student_id?(sessionsByStudent.get(row.student_id)??[]).filter(s=>periodOf(s.sessionDate??"")===row.month_year):[],paymentCount:payments.length,recordedPaymentAmount,latestPaymentAt:payments[0]?.paid_at??null,reconciliation,reportPublished:row.student_id?publishedReports.has(row.student_id+":"+row.month_year):false};
 });
 return {invoices,summary:{total:invoices.length,draft:invoices.filter(x=>x.status==="draft").length,sent:invoices.filter(x=>x.status==="sent").length,paid:invoices.filter(x=>x.status==="paid").length,payments:invoices.reduce((n,x)=>n+x.paymentCount,0),needsReview:invoices.filter(x=>x.reconciliation!=="none").length}};
}
