// Patient inform modelleri
export interface PatientInformRequest {
  identity: string;
  phone?: string;
  address?: string;
  alergy?: string;
  diases?: string;
  medicine?: string;
  medicineDate?: string; // yyyy-MM-dd
  medicineTime?: string; // HH:mm
  birthDate?: string;    // yyyy-MM-dd
}

export interface PatientInformResponse {
  id:        number;
  identity:  string;     // 🔴 eksik olan buydu
  firstName: string;     // backend DTO'sunda firstName
  lastName:  string;
  email:     string;
  phone?:    string;
  address?:  string;
  alergy?:   string;
  diases?:   string;
  medicine?: string;
  medicineDate?: string;
  medicineTime?: string;
  birthDate?:   string;
}
