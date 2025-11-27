export interface PatientFormRequest {
  firstName: string;
  lastName:  string;
  appointmentDate: string;  // “yyyy-MM-dd”
  appointmentTime: string;  // “HH:mm”
  doctorId: number;
}
