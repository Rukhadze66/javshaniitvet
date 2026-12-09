import {createContext,useContext,useState,useEffect,type ReactNode} from 'react';import{copy,type Language}from'../i18n/translations';
const C=createContext<{lang:Language;setLang:(v:Language)=>void;t:(typeof copy)[Language]}>({lang:'ka',setLang:()=>{},t:copy.ka});export function LanguageProvider({children}:{children:ReactNode}){const[lang,setLang]=useState<Language>('ka');useEffect(()=>{document.documentElement.lang=lang},[lang]);return <C.Provider value={{lang,setLang,t:copy[lang]}}>{children}</C.Provider>}export const useLanguage=()=>useContext(C);


