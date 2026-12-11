import {describe,expect,it} from "vitest";
import {decryptTutorPassword,encryptTutorPassword} from "./tutor-password-envelope";

const keyring={activeKeyId:"test-k1",keys:{ "test-k1":Buffer.alloc(32,7) }};
describe("Tutor password envelope",()=>{
 it("round-trips a password with a Tutor-bound authenticated envelope",()=>{
  const tutorId="00000000-0000-4000-8000-000000000123";
  const envelope=encryptTutorPassword({tutorId,password:"Correct-Horse-Battery-9",keyring});
  expect(envelope.algorithm).toBe("A256GCM");
  expect(decryptTutorPassword({tutorId,envelope,keyring})).toBe("Correct-Horse-Battery-9");
 });
 it("rejects a different Tutor identity",()=>{
  const envelope=encryptTutorPassword({tutorId:"tutor-a",password:"Correct-Horse-Battery-9",keyring});
  expect(()=>decryptTutorPassword({tutorId:"tutor-b",envelope,keyring})).toThrow();
 });
 it("rejects passwords outside the configured length bounds",()=>{
  expect(()=>encryptTutorPassword({tutorId:"tutor-a",password:"short",keyring})).toThrow();
 });
});
