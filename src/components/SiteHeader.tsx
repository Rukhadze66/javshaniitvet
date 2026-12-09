import {useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import BrandLogo from './BrandLogo';
import {Arrow} from './Icons';
export default function SiteHeader(){const{lang,setLang,t}=useLanguage();const[menu,setMenu]=useState(false);return <header className="nav"><BrandLogo/><nav className={menu?'open':''}>{t.nav.map((x,i)=><a onClick={()=>setMenu(false)} href={['/#home','/#partner','/#how-it-works','/#benefits','/#faq'][i]} key={x}>{x}</a>)}</nav><button className="lang" onClick={()=>setLang(lang==='ka'?'en':'ka')}>{lang==='ka'?'EN':'ქარ'}</button><a className="button nav-cta" href="/#partner">{t.partner}<Arrow/></a><button className="hamb" onClick={()=>setMenu(!menu)} aria-label={t.menu}>☰</button></header>}
