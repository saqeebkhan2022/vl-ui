import {site} from '../lib/publicData';export default function robots(){return {rules:{userAgent:'*',allow:'/',disallow:['/register','/agreement']},sitemap:site+'/sitemap.xml'}}
