"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";

type ContactField = {
  id: string;
  label: string;
  name: string;
  type: string;
  placeholder: string;
  autoComplete?: string;
  required?: boolean;
  icon: "user" | "building" | "mail" | "phone" | "message";
};

const contactFields: ContactField[] = [
  {
    id: "contact-name",
    label: "Nome",
    name: "name",
    type: "text",
    placeholder: "Seu nome completo",
    autoComplete: "name",
    required: true,
    icon: "user",
  },
  {
    id: "contact-company",
    label: "Empresa",
    name: "company",
    type: "text",
    placeholder: "Nome da sua empresa",
    autoComplete: "organization",
    icon: "building",
  },
  {
    id: "contact-email",
    label: "E-mail",
    name: "email",
    type: "email",
    placeholder: "seu@email.com.br",
    autoComplete: "email",
    required: true,
    icon: "mail",
  },
  {
    id: "contact-phone",
    label: "Telefone",
    name: "phone",
    type: "tel",
    placeholder: "(11) 99999-9999",
    autoComplete: "tel",
    icon: "phone",
  },
  {
    id: "contact-subject",
    label: "Assunto",
    name: "subject",
    type: "text",
    placeholder: "Como podemos ajudar?",
    required: true,
    icon: "message",
  },
];

/**
 * Renderiza um icone SVG de linha para manter unidade visual nos campos.
 */
function FieldIcon({ icon }: { icon: ContactField["icon"] }) {
  const iconPaths = {
    user: (
      <>
        <path d="M20 21a8 8 0 0 0-16 0" />
        <circle cx="12" cy="7" r="4" />
      </>
    ),
    building: (
      <>
        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18" />
        <path d="M6 12H4a2 2 0 0 0-2 2v8h20v-8a2 2 0 0 0-2-2h-2" />
        <path d="M10 6h4" />
        <path d="M10 10h4" />
        <path d="M10 14h4" />
      </>
    ),
    mail: (
      <>
        <rect width="18" height="14" x="3" y="5" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.12.96.34 1.9.66 2.8a2 2 0 0 1-.45 2.11L8 9.94a16 16 0 0 0 6 6l1.31-1.31a2 2 0 0 1 2.11-.45c.9.32 1.84.54 2.8.66A2 2 0 0 1 22 16.9Z" />
    ),
    message: (
      <>
        <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
        <path d="M8 9h8" />
        <path d="M8 13h5" />
      </>
    ),
  };

  return (
    <svg className="contact-form__field-icon" viewBox="0 0 24 24" aria-hidden="true">
      {iconPaths[icon]}
    </svg>
  );
}

/**
 * Renderiza um campo padronizado do formulario de contato.
 */
function ContactInputField({
  field,
  value,
  onChange,
}: {
  field: ContactField;
  value?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  const fieldClassName =
    field.name === "subject" ? "contact-form__field contact-form__field--full" : "contact-form__field";
  const controlledProps = value === undefined ? {} : { value, onChange };

  return (
    <div className={fieldClassName}>
      <label htmlFor={field.id}>{field.label}</label>
      <div className="contact-form__control">
        <input
          id={field.id}
          name={field.name}
          type={field.type}
          autoComplete={field.autoComplete}
          placeholder={field.placeholder}
          required={field.required}
          {...controlledProps}
        />
        <FieldIcon icon={field.icon} />
      </div>
    </div>
  );
}

/**
 * Simula o envio do formulario e mantem feedback visual para integracao futura.
 */
export function ContactForm() {
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [subjectValue, setSubjectValue] = useState("");

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const selectedSubject = searchParams.get("assunto");

    if (selectedSubject) {
      setSubjectValue(selectedSubject);
    }
  }, []);

  /**
   * Mantem o campo de assunto sincronizado com a edicao manual do usuario.
   */
  function handleSubjectChange(event: ChangeEvent<HTMLInputElement>) {
    setSubjectValue(event.target.value);
  }

  /**
   * Intercepta o envio para mostrar estado de sucesso sem usar alert.
   */
  function handleContactFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionMessage("Mensagem preparada para envio. A integração com backend pode ser conectada aqui.");
    event.currentTarget.reset();
    setSubjectValue("");
  }

  return (
    <form className="contact-form" onSubmit={handleContactFormSubmit}>
      {contactFields.map((field) => {
        const isSubjectField = field.name === "subject";

        return (
          <ContactInputField
            key={field.id}
            field={field}
            value={isSubjectField ? subjectValue : undefined}
            onChange={isSubjectField ? handleSubjectChange : undefined}
          />
        );
      })}

      <div className="contact-form__field contact-form__field--full">
        <label htmlFor="contact-message">Mensagem</label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Descreva sua necessidade ou deixe sua mensagem..."
          required
        />
      </div>

      <div className="contact-form__footer">
        <button type="submit">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m22 2-7 20-4-9-9-4Z" />
            <path d="M22 2 11 13" />
          </svg>
          Enviar mensagem
        </button>
        <span className="contact-form__security">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect width="18" height="11" x="3" y="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          Suas informações estão seguras conosco.
        </span>
      </div>

      <p className="form-feedback" role="status" aria-live="polite">
        {submissionMessage}
      </p>
    </form>
  );
}
