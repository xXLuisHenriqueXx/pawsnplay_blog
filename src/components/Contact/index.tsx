import { useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Header from "../ui/Header";
import Section from "../ui/Section";
import Card from "../ui/Card";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/Field";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { Textarea } from "../ui/TextArea";

import { CONTACTS } from "@/static/data/Contacts";
import {
  contactSchema,
  type ContactValues,
} from "@/static/schema/contact.schema";
import { useReveal } from "@/hooks/useReveal";
import { MOTION } from "@/lib/motion";

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useReveal(sectionRef, {
    selector: "[data-reveal]",
    stagger: MOTION.stagger.standard,
  });

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactValues) => {
    console.log(data);
  };

  return (
    <div ref={sectionRef}>
      <Section
        id="contact"
        aria-label="Contact"
        className="gap-y-16 xl:px-36 bg-foreground text-background"
      >
        <Header
          className="text-background [&_svg]:fill-background"
          title="Get in touch"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ul className="grid grid-cols-2 gap-8">
            {CONTACTS.map((contact) => (
              <li
                key={contact.id}
                data-reveal
                className="group/contact flex flex-col gap-y-2"
              >
                <contact.icon
                  className="size-6 transition-transform duration-250 ease-out group-hover/contact:-translate-y-0.5 group-hover/contact:scale-110 motion-reduce:transition-none"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-semibold">{contact.name}</h3>
                  <p className="text-sm text-background/75">
                    {contact.description}
                  </p>
                </div>

                <p className="text-sm font-semibold">{contact.value}</p>
              </li>
            ))}
          </ul>

          <Card data-reveal className="p-8 text-foreground">
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <h3 className="text-3xl font-extrabold text-foreground">
                Let's talk
              </h3>

              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="name" className="text-foreground/75">
                      Name *
                    </FieldLabel>
                    <Input
                      {...field}
                      id="name"
                      aria-invalid={fieldState.invalid}
                      placeholder="Your name ..."
                      autoComplete="name"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="email" className="text-foreground/75">
                      Email *
                    </FieldLabel>
                    <Input
                      {...field}
                      id="email"
                      type="email"
                      aria-invalid={fieldState.invalid}
                      placeholder="Your email ..."
                      autoComplete="email"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="subject"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="subject"
                      className="text-foreground/75"
                    >
                      Subject *
                    </FieldLabel>
                    <Input
                      {...field}
                      id="subject"
                      aria-invalid={fieldState.invalid}
                      placeholder="Subject ..."
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="message"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="message"
                      className="text-foreground/75"
                    >
                      Message *
                    </FieldLabel>
                    <Textarea
                      {...field}
                      id="message"
                      aria-invalid={fieldState.invalid}
                      placeholder="Your message ..."
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Button
                className="hover:bg-foreground/90 hover:text-background"
                variant="secondary"
                type="submit"
              >
                Send message
              </Button>
            </FieldGroup>
          </form>
          </Card>
        </div>
      </Section>
    </div>
  );
};

export default Contact;
