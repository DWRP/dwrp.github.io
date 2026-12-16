import type { AppLocale } from "@/i18n/routing";
import en from "../../messages/en.json";
import ptBR from "../../messages/pt-BR.json";
import es from "../../messages/es.json";
import zhCN from "../../messages/zh-CN.json";

export const catalogs: Record<AppLocale, typeof en> = {
  en,
  "pt-BR": ptBR,
  es,
  "zh-CN": zhCN,
};
