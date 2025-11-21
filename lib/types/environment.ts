export interface EnvironmentField {
  label: string;
  value: string;
}

export interface EnvironmentSection {
  heading: string;
  fields: EnvironmentField[];
}

export interface EnvironmentCardConfig {
  id: string;
  title: string;
  badge?: string;
  sections: EnvironmentSection[];
}

export interface EnvironmentCardFieldChange {
  cardId: string;
  sectionHeading: string;
  label: string;
  value: string;
}
