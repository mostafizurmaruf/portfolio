import { getContact } from '@/lib/data';
import { ContactForm } from '@/components/settings/ContactForm';
import { PageHeader } from '@/components/settings/PageHeader';

export default async function ContactSettingsPage() {
  return (
    <>
      <PageHeader title="Contact" description="Contact details and social links." />
      <ContactForm initial={await getContact()} />
    </>
  );
}
