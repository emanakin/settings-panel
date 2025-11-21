import styles from "@/styles/EnvironmentCard.module.css";

export interface EnvironmentField {
  label: string;
  value: string;
}

export interface EnvironmentSection {
  heading: string;
  fields: EnvironmentField[];
}

export interface EnvironmentCardProps {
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

export interface EnvironmentCardComponentProps extends EnvironmentCardProps {
  onFieldChange?: (change: EnvironmentCardFieldChange) => void;
}

const EnvironmentCard = ({
  id,
  title,
  badge,
  sections,
  onFieldChange,
}: EnvironmentCardComponentProps) => {
  return (
    <article className={styles.card}>
      <header className={styles.cardHeader}>
        <span className={styles.title}>{title}</span>
        {badge ? <span className={styles.badge}>{badge}</span> : null}
      </header>

      {sections.map((section) => (
        <section className={styles.section} key={section.heading}>
          <h3 className={styles.sectionTitle}>{section.heading}</h3>
          <dl className={styles.fieldList}>
            {section.fields.map((field) => (
              <div className={styles.fieldRow} key={field.label}>
                <dt className={styles.fieldLabel}>{field.label}</dt>
                <dd className={styles.fieldValue}>
                  <input
                    aria-label={`${section.heading} ${field.label}`}
                    className={styles.fieldInput}
                    name={`${id}-${section.heading}-${field.label}`}
                    onChange={(event) =>
                      onFieldChange?.({
                        cardId: id,
                        sectionHeading: section.heading,
                        label: field.label,
                        value: event.target.value,
                      })
                    }
                    type="text"
                    value={field.value}
                  />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </article>
  );
};

export default EnvironmentCard;
