
// import { useState , useEffect } from 'react';
// import { zodResolver } from '@hookform/resolvers/zod';
// import {
//   AlertCircle,
//   Check,
//   Eye,
//   EyeOff,
//   LoaderCircleIcon,
// } from 'lucide-react';
// import { useForm } from 'react-hook-form';
// import { Link, useNavigate, useParams } from 'react-router-dom';
// import { Alert, AlertIcon, AlertTitle } from '@/components/ui/alert';
// import { Button } from '@/components/ui/button';
// import { Checkbox } from '@/components/ui/checkbox';
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from '@/components/ui/form';
// import { Input } from '@/components/ui/input';
// import { getSignupSchema } from '../forms/signup-schema';
// import { registerRequest } from '@/auth/lib/authService';

// export function SignUpPage() {
//   const navigate = useNavigate();
//   const { entrepriseSlug: entrepriseSlugFromUrl } = useParams();
//   const isClientSignup = !!entrepriseSlugFromUrl;
//   useEffect(() => {
//     localStorage.removeItem('accessToken');
//     localStorage.removeItem('entrepriseId');
//     localStorage.removeItem('clientId');
//   }, []);
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [error, setError] = useState(null);
//   const [successMessage, setSuccessMessage] = useState(null);

//   const form = useForm({
//     resolver: zodResolver(
//       getSignupSchema(isClientSignup ? 'CLIENT' : 'ENTREPRISE')
//     ),
//     defaultValues: {
//       email: '',
//       password: '',
//       confirmPassword: '',
//       firstName: '',
//       lastName: '',
//       nomComplet: '',
//       terms: false,
//       entrepriseSlug: entrepriseSlugFromUrl || '',
//       nomEntreprise: '',
//       slug: '',
//     },
//   });
//   useEffect(() => {
//   if (entrepriseSlugFromUrl) {
//     form.setValue('entrepriseSlug', entrepriseSlugFromUrl);
//   }
// }, [entrepriseSlugFromUrl, form]);

//   async function onSubmit(values) {
//     try {
//       setIsProcessing(true);
//       setError(null);

//       const nomComplet = isClientSignup
//         ? `${values.firstName} ${values.lastName}`.trim()
//         : values.nomComplet;

//       const payload = isClientSignup
//         ? {
//             type: 'CLIENT',
//             email: values.email,
//             motDePasse: values.password,
//             nomComplet,
//             entrepriseSlug: entrepriseSlugFromUrl,
//           }
//         : {
//             type: 'ENTREPRISE',
//             email: values.email,
//             motDePasse: values.password,
//             nomComplet,
//             nomEntreprise: values.nomEntreprise,
//             slug: values.slug,
//             logo: null,
//             couleurPrincipale: '#0ea5e9',
//           };

//       console.log('payload envoyé au backend =', payload);

//       await registerRequest(payload);

//       setSuccessMessage(
//         'Inscription réussie. Vous pouvez maintenant vous connecter.'
//       );

//       setTimeout(() => {
//         navigate(
//           isClientSignup
//             ? `/${entrepriseSlugFromUrl}/auth/signin`
//             : '/auth/signin'
//         );
//       }, 1500);
//     } catch (err) {
//       console.error('Registration error:', err);

//       const message =
//         err?.response?.data?.message ||
//         err?.message ||
//         "Une erreur est survenue lors de l'inscription.";

//       setError(Array.isArray(message) ? message.join(', ') : message);
//     } finally {
//       setIsProcessing(false);
//     }
//   }

//   return (
//     <Form {...form}>
//       <form
// onSubmit={form.handleSubmit(
//   onSubmit,
//   (errors) => {
//     console.log('Erreurs validation signup:', errors);
//   }
// )}
//         className="block w-full space-y-5"
//       >
//         <div className="space-y-1 pb-3 text-center">
//           <h1 className="text-2xl font-semibold tracking-tight">
//             {isClientSignup ? "Inscription Client" : "Inscription Entreprise"}
//           </h1>
//           <p className="text-sm text-muted-foreground">
//             Créez votre compte pour commencer
//           </p>
//         </div>

//         {error && (
//           <Alert
//             variant="destructive"
//             appearance="light"
//             onClose={() => setError(null)}
//           >
//             <AlertIcon>
//               <AlertCircle />
//             </AlertIcon>
//             <AlertTitle>{error}</AlertTitle>
//           </Alert>
//         )}

//         {successMessage && (
//           <Alert appearance="light" onClose={() => setSuccessMessage(null)}>
//             <AlertIcon>
//               <Check />
//             </AlertIcon>
//             <AlertTitle>{successMessage}</AlertTitle>
//           </Alert>
//         )}

//         {isClientSignup ? (
//           <>
//             <FormField
//               control={form.control}
//               name="firstName"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Prénom</FormLabel>
//                   <FormControl>
//                     <Input
//                       placeholder="Entrez votre prénom"
//                       {...field}
//                       value={field.value || ''}
//                     />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             <FormField
//               control={form.control}
//               name="lastName"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Nom</FormLabel>
//                   <FormControl>
//                     <Input
//                       placeholder="Entrez votre nom"
//                       {...field}
//                       value={field.value || ''}
//                     />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//           </>
//         ) : (
//           <>
//             <FormField
//               control={form.control}
//               name="nomComplet"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Nom complet</FormLabel>
//                   <FormControl>
//                     <Input
//                       placeholder="Nom complet du responsable"
//                       {...field}
//                       value={field.value || ''}
//                     />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             <FormField
//               control={form.control}
//               name="nomEntreprise"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Nom entreprise</FormLabel>
//                   <FormControl>
//                     <Input
//                       placeholder="Nom de votre entreprise"
//                       {...field}
//                       value={field.value || ''}
//                     />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             <FormField
//               control={form.control}
//               name="slug"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Slug entreprise</FormLabel>
//                   <FormControl>
//                     <Input
//                       placeholder="slug-entreprise"
//                       {...field}
//                       value={field.value || ''}
//                     />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//           </>
//         )}

//         <FormField
//           control={form.control}
//           name="email"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Email</FormLabel>
//               <FormControl>
//                 <Input
//                   placeholder="Your email address"
//                   type="email"
//                   {...field}
//                   value={field.value || ''}
//                 />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name="password"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Mot de passe</FormLabel>
//               <div className="relative">
//                 <Input
//                   placeholder="Create a password"
//                   type={passwordVisible ? 'text' : 'password'}
//                   {...field}
//                   value={field.value || ''}
//                 />
//                 <Button
//                   type="button"
//                   variant="ghost"
//                   mode="icon"
//                   onClick={() => setPasswordVisible(!passwordVisible)}
//                   className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
//                 >
//                   {passwordVisible ? (
//                     <EyeOff className="h-4 w-4 text-muted-foreground" />
//                   ) : (
//                     <Eye className="h-4 w-4 text-muted-foreground" />
//                   )}
//                 </Button>
//               </div>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name="confirmPassword"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Confirmer le mot de passe</FormLabel>
//               <div className="relative">
//                 <Input
//                   placeholder="Confirm your password"
//                   type={confirmPasswordVisible ? 'text' : 'password'}
//                   {...field}
//                   value={field.value || ''}
//                 />
//                 <Button
//                   type="button"
//                   variant="ghost"
//                   mode="icon"
//                   onClick={() =>
//                     setConfirmPasswordVisible(!confirmPasswordVisible)
//                   }
//                   className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
//                 >
//                   {confirmPasswordVisible ? (
//                     <EyeOff className="h-4 w-4 text-muted-foreground" />
//                   ) : (
//                     <Eye className="h-4 w-4 text-muted-foreground" />
//                   )}
//                 </Button>
//               </div>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name="terms"
//           render={({ field }) => (
//             <FormItem className="flex flex-row items-start space-x-0.5 space-y-0 rounded-md">
//               <FormControl>
//                 <Checkbox
//                   checked={field.value}
//                   onCheckedChange={field.onChange}
//                 />
//               </FormControl>
//               <div className="space-y-1 leading-none">
//                 <FormLabel className="text-sm text-muted-foreground">
//                   J’accepte{' '}
//                   <Link
//                     to="#"
//                     className="text-sm font-semibold text-foreground hover:text-primary"
//                   >
//                     la politique de confidentialité
//                   </Link>
//                 </FormLabel>
//                 <FormMessage />
//               </div>
//             </FormItem>
//           )}
//         />

//         <Button type="submit" className="w-full" disabled={isProcessing}>
//           {isProcessing ? (
//             <span className="flex items-center gap-2">
//               <LoaderCircleIcon className="h-4 w-4 animate-spin" />
//               Creating account...
//             </span>
//           ) : (
//             "Créer un compte"
//           )}
//         </Button>

//         <div className="text-center text-sm text-muted-foreground">
//           Vous avez déjà un compte ?{' '}
//           <Link
//             to={
//               isClientSignup
//                 ? `/${entrepriseSlugFromUrl}/auth/signin`
//                 : '/auth/signin'
//             }
//             className="text-sm font-semibold text-foreground hover:text-primary"
//           >
//             Se connecter
//           </Link>
//         </div>
//       </form>
//     </Form>
//   );
// }
import { useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  Check,
  Eye,
  EyeOff,
  LoaderCircleIcon,
  Building2,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Smartphone,
  Mail,
  Lock,
  User,
  Building,
  Hash,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Alert, AlertIcon, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { getSignupSchema } from '../forms/signup-schema';
import { registerRequest } from '@/auth/lib/authService';

const API_URL = 'http://localhost:3000';

// ─── Helpers ──────────────────────────────────────────────────────────────────
const hexToRgba = (hex, opacity = 1) => {
  if (!hex || typeof hex !== 'string') return `rgba(37,99,235,${opacity})`;
  const c = hex.replace('#', '');
  if (c.length !== 6) return `rgba(37,99,235,${opacity})`;
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${opacity})`;
};

const getLogoSrc = (logo) => {
  if (!logo) return null;
  if (logo.startsWith('http')) return logo;
  if (logo.startsWith('/uploads')) return `${API_URL}${logo}`;
  return logo;
};

// ─── COMPOSANT CLIENT - DESIGN CENTRÉ PARFAIT ─────────────────────────────────
const ClientSignupLayout = ({ children, entreprise, primaryColor }) => {
  const logoSrc = getLogoSrc(entreprise?.logo);
  const c = primaryColor || '#2563eb';

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 overflow-auto">
      <div className="w-full max-w-md mx-auto p-4 sm:p-6">
        {/* Logo et branding */}
        <div className="text-center mb-8">
          {logoSrc ? (
            <img src={logoSrc} alt={entreprise?.nom} className="h-12 w-auto mx-auto" />
          ) : (
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 shadow-lg">
              <Building2 className="h-6 w-6 text-white" />
            </div>
          )}
          <h1 className="mt-4 text-2xl font-bold text-slate-800">{entreprise?.nom || 'Espace client'}</h1>
          <p className="mt-1 text-sm text-slate-500">Créez votre compte client</p>
        </div>

        {/* Carte du formulaire */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
          {children}
        </div>
        
        {/* Footer */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Sécurisé</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> 24/7</span>
            <span>•</span>
            <span className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Conforme RGPD</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── COMPOSANT ADMIN - DESIGN CENTRÉ PARFAIT ───────────────────────────────────
const AdminSignupLayout = ({ children }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50 overflow-auto">
      <div className="w-full max-w-md mx-auto p-4 sm:p-6">
        {/* Logo BWS */}
      

        {/* Carte du formulaire */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
          {children}
        </div>
        
        {/* Footer */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Paiement sécurisé</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Smartphone className="h-3 w-3" /> Mobile ready</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── FORMULAIRE D'INSCRIPTION OPTIMISÉ ──────────────────────────────────────────
const SignupForm = ({
  onSubmit,
  isProcessing,
  error,
  successMessage,
  setError,
  setSuccessMessage,
  isClientSignup,
  entrepriseSlug,
  primaryColor = '#2563eb',
}) => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const accent = isClientSignup ? primaryColor : '#f97316';

  const form = useForm({
    resolver: zodResolver(getSignupSchema(isClientSignup ? 'CLIENT' : 'ENTREPRISE')),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      firstName: '',
      lastName: '',
      nomComplet: '',
      terms: false,
      entrepriseSlug: entrepriseSlug || '',
      nomEntreprise: '',
      slug: '',
    },
  });

  // Mise à jour du slug si présent dans l'URL
  useEffect(() => {
    if (entrepriseSlug) {
      form.setValue('entrepriseSlug', entrepriseSlug);
    }
  }, [entrepriseSlug, form]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        {/* En-tête du formulaire */}
        <div className="text-center pb-2">
          <h2 className="text-xl font-semibold text-slate-800">
            {isClientSignup ? 'Créer un compte client' : 'Inscription entreprise'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {isClientSignup
              ? 'Rejoignez l\'espace client sécurisé'
              : 'Créez votre espace professionnel'}
          </p>
        </div>

        {/* Alertes */}
        {error && (
          <Alert variant="destructive" className="border-red-200 bg-red-50">
            <AlertIcon><AlertCircle className="h-4 w-4 text-red-600" /></AlertIcon>
            <AlertTitle className="text-sm text-red-800">{error}</AlertTitle>
          </Alert>
        )}
        {successMessage && (
          <Alert className="border-green-200 bg-green-50">
            <AlertIcon><Check className="h-4 w-4 text-green-600" /></AlertIcon>
            <AlertTitle className="text-sm text-green-800">{successMessage}</AlertTitle>
          </Alert>
        )}

        {/* Champs Client */}
        {isClientSignup && (
          <>
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-slate-700">
                    Prénom
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Votre prénom"
                      className="h-10 border-slate-200 focus:border-blue-400 focus:ring-blue-400"
                      {...field}
                      value={field.value || ''}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-slate-700">
                    Nom
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Votre nom"
                      className="h-10 border-slate-200 focus:border-blue-400 focus:ring-blue-400"
                      {...field}
                      value={field.value || ''}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        )}

        {/* Champs Entreprise */}
        {!isClientSignup && (
          <>
            <FormField
              control={form.control}
              name="nomComplet"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-slate-700">
                    Nom complet du responsable
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Nom et prénom"
                      className="h-10 border-slate-200 focus:border-orange-400 focus:ring-orange-400"
                      {...field}
                      value={field.value || ''}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="nomEntreprise"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-slate-700">
                    Nom de l'entreprise
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Nom de votre entreprise"
                      className="h-10 border-slate-200 focus:border-orange-400 focus:ring-orange-400"
                      {...field}
                      value={field.value || ''}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="slug"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-slate-700">
                    Slug de l'entreprise
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="mon-entreprise"
                      className="h-10 border-slate-200 focus:border-orange-400 focus:ring-orange-400"
                      {...field}
                      value={field.value || ''}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        )}

        {/* Email */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-slate-700">
                Adresse email
              </FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="exemple@email.com"
                  className="h-10 border-slate-200 focus:border-blue-400 focus:ring-blue-400"
                  {...field}
                  value={field.value || ''}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Mot de passe */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-slate-700">
                Mot de passe
              </FormLabel>
              <div className="relative">
                <Input
                  type={passwordVisible ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="h-10 border-slate-200 pr-10 focus:border-blue-400 focus:ring-blue-400"
                  {...field}
                  value={field.value || ''}
                />
                <button
                  type="button"
                  onClick={() => setPasswordVisible(!passwordVisible)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {passwordVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Confirmation mot de passe */}
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-slate-700">
                Confirmer le mot de passe
              </FormLabel>
              <div className="relative">
                <Input
                  type={confirmPasswordVisible ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="h-10 border-slate-200 pr-10 focus:border-blue-400 focus:ring-blue-400"
                  {...field}
                  value={field.value || ''}
                />
                <button
                  type="button"
                  onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {confirmPasswordVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Conditions */}
        <div className="flex items-center gap-2">
          <Checkbox
            id="terms"
            checked={form.watch('terms')}
            onCheckedChange={(checked) => form.setValue('terms', checked)}
            className="border-slate-300"
          />
          <label htmlFor="terms" className="text-sm text-slate-600 cursor-pointer">
            J'accepte{' '}
            <Link to="#" className="font-semibold hover:underline" style={{ color: accent }}>
              les conditions d'utilisation
            </Link>
          </label>
        </div>

        {/* Bouton d'inscription */}
        <Button
          type="submit"
          disabled={isProcessing}
          className="h-10 w-full text-sm font-semibold text-white transition-all hover:opacity-90 shadow-md"
          style={{ background: `linear-gradient(135deg, ${accent}, ${hexToRgba(accent, 0.8)})` }}
        >
          {isProcessing ? (
            <span className="flex items-center justify-center gap-2">
              <LoaderCircleIcon className="h-4 w-4 animate-spin" />
              Inscription en cours...
            </span>
          ) : (
            "Créer un compte"
          )}
        </Button>

        {/* Lien connexion */}
        <p className="text-center text-sm text-slate-500 pt-2">
          Vous avez déjà un compte ?{' '}
          <Link
            to={isClientSignup ? `/${entrepriseSlug}/auth/signin` : '/auth/signin'}
            className="font-semibold hover:underline"
            style={{ color: accent }}
          >
            Se connecter
          </Link>
        </p>
      </form>
    </Form>
  );
};

// ─── PAGE PRINCIPALE ──────────────────────────────────────────────────────────
export function SignUpPage() {
  const navigate = useNavigate();
  const { entrepriseSlug: entrepriseSlugFromUrl } = useParams();
  const isClientSignup = !!entrepriseSlugFromUrl;
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [entreprise, setEntreprise] = useState(null);
  const [loadingEntreprise, setLoadingEntreprise] = useState(false);

  // Nettoyage du localStorage au chargement
  useEffect(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('entrepriseId');
    localStorage.removeItem('clientId');
  }, []);

  // Chargement des infos entreprise pour le contexte client
  useEffect(() => {
    if (isClientSignup && entrepriseSlugFromUrl) {
      setLoadingEntreprise(true);
      import('@/services/entrepriseService').then(({ getEntrepriseBySlug }) => {
        getEntrepriseBySlug(entrepriseSlugFromUrl)
          .then((data) => {
            setEntreprise(data);
            if (data?.couleurPrincipale) {
              localStorage.setItem('entrepriseColor', data.couleurPrincipale);
            }
          })
          .catch((err) => {
            console.error('Erreur chargement entreprise:', err);
          })
          .finally(() => setLoadingEntreprise(false));
      });
    }
  }, [isClientSignup, entrepriseSlugFromUrl]);

  const primaryColor = entreprise?.couleurPrincipale || '#2563eb';

  async function onSubmit(values) {
    try {
      setIsProcessing(true);
      setError(null);

      const nomComplet = isClientSignup
        ? `${values.firstName} ${values.lastName}`.trim()
        : values.nomComplet;

      const payload = isClientSignup
        ? {
            type: 'CLIENT',
            email: values.email,
            motDePasse: values.password,
            nomComplet,
            entrepriseSlug: entrepriseSlugFromUrl,
          }
        : {
            type: 'ENTREPRISE',
            email: values.email,
            motDePasse: values.password,
            nomComplet,
            nomEntreprise: values.nomEntreprise,
            slug: values.slug,
            logo: null,
            couleurPrincipale: '#f97316',
          };

      console.log('payload envoyé au backend =', payload);

      await registerRequest(payload);

      setSuccessMessage(
        'Inscription réussie ! Vous allez être redirigé vers la page de connexion.'
      );

      setTimeout(() => {
        navigate(
          isClientSignup
            ? `/${entrepriseSlugFromUrl}/auth/signin`
            : '/auth/signin'
        );
      }, 1500);
    } catch (err) {
      console.error('Registration error:', err);

      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Une erreur est survenue lors de l'inscription.";

      setError(Array.isArray(message) ? message.join(', ') : message);
    } finally {
      setIsProcessing(false);
    }
  }

  const formProps = {
    onSubmit,
    isProcessing,
    error,
    successMessage,
    setError,
    setSuccessMessage,
  };

  // État de chargement
  if (isClientSignup && loadingEntreprise) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="relative">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
          </div>
          <p className="mt-4 text-sm text-slate-500">Chargement de votre espace...</p>
        </div>
      </div>
    );
  }

  // Rendu Client
  if (isClientSignup) {
    return (
      <ClientSignupLayout entreprise={entreprise} primaryColor={primaryColor}>
        <SignupForm
          {...formProps}
          isClientSignup={true}
          entrepriseSlug={entrepriseSlugFromUrl}
          primaryColor={primaryColor}
        />
      </ClientSignupLayout>
    );
  }

  // Rendu Admin
  return (
    <AdminSignupLayout>
      <SignupForm
        {...formProps}
        isClientSignup={false}
        entrepriseSlug={null}
        primaryColor="#f97316"
      />
    </AdminSignupLayout>
  );
}