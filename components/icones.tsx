'use client'
// 18/12/2026 : icônes servies comme composants client. Dans un composant serveur, une icône lucide est écrite
// deux fois dans la page (le SVG dans le HTML, puis tout son arbre dans la charge RSC de Next.js) ; importée
// d'ici, la charge RSC ne contient plus qu'une référence de quelques octets. Les composants serveur importent
// leurs icônes depuis '@/components/icones' au lieu de 'lucide-react'.
import {
  AlertTriangle, ArrowRight, BadgeCheck, BookOpen, Building2, CalendarDays, Camera, Check, CheckCircle2, ClipboardList,
  Clock, Crown, ExternalLink, FileText, Hand, HelpCircle, Landmark, Leaf, ListChecks, MapPin, MessageCircle, Phone,
  PhoneCall, Play, Quote, Ruler, Search, ShieldCheck, Siren, SprayCan, Star, Users, X, Youtube,
} from 'lucide-react'

export {
  AlertTriangle, ArrowRight, BadgeCheck, BookOpen, Building2, CalendarDays, Camera, Check, CheckCircle2, ClipboardList,
  Clock, Crown, ExternalLink, FileText, Hand, HelpCircle, Landmark, Leaf, ListChecks, MapPin, MessageCircle, Phone,
  PhoneCall, Play, Quote, Ruler, Search, ShieldCheck, Siren, SprayCan, Star, Users, X, Youtube,
}
