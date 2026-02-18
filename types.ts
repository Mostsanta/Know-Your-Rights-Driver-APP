
export enum JurisdictionType {
  CITY_POLICE = 'City Police / Local PD',
  COUNTY_SHERIFF = 'County Sheriff',
  STATE_TROOPER = 'State Trooper / Highway Patrol',
  US_MARSHAL = 'US Marshals / Federal',
  TRIBAL_POLICE = 'Tribal Reservation Police',
  MILITARY_POLICE = 'Military Police / Base Security',
  CUSTOMS_BORDER = 'CBP / Border Patrol'
}

export interface LegalRightsData {
  summary: string;
  policeObligations: string[];
  driverRights: string[];
  constitutionalReferences: string[];
  commercialDriverNotes?: string;
  specificLaws?: string[];
  jurisdictionNuances: string;
}

export interface SearchParams {
  state: string;
  city: string;
  jurisdiction: JurisdictionType;
  isCommercialDriver: boolean;
}
