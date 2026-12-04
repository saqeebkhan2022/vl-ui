import {dictionary} from '../../lib/i18n';
import RegistrationForm from '../../components/RegistrationForm';export const metadata={title:'Register',description:'Register and review your client agreement.',robots:{index:false,follow:false}};export default async function Page(){const t=await dictionary();return <section className="wrap section"><RegistrationForm t={t}/></section>}
