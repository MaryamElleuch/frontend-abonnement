// import { useState } from 'react';
// import { zodResolver } from '@hookform/resolvers/zod';
// import {
//   AlertCircle,
//   Check,
//   Eye,
//   EyeOff,
//   LoaderCircleIcon,
// } from 'lucide-react';
// import { useForm } from 'react-hook-form';
// import { Link, useNavigate } from 'react-router-dom';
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
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [error, setError] = useState(null);
//   const [successMessage, setSuccessMessage] = useState(null);
//   // const [typeCompte, setTypeCompte] = useState('CLIENT');

//   const form = useForm({
//     resolver: zodResolver(getSignupSchema(typeCompte)),
//     defaultValues: {
//       email: '',
//       password: '',
//       confirmPassword: '',
//       firstName: '',
//       lastName: '',
//       nomComplet: '',
//       terms: false,
//       entrepriseSlug: '',
//       nomEntreprise: '',
//       slug: '',
//     },
//   });

//   async function onSubmit(values) {
//     try {
//       setIsProcessing(true);
//       setError(null);

//       const nomComplet =
//         typeCompte === 'ENTREPRISE'
//           ? values.nomComplet
//           : `${values.firstName} ${values.lastName}`.trim();

//       const payload =
//         typeCompte === 'ENTREPRISE'
//           ? {
//               type: 'ENTREPRISE',
//               email: values.email,
//               motDePasse: values.password,
//               nomComplet,
//               nomEntreprise: values.nomEntreprise,
//               slug: values.slug,
//               logo: null,
//               couleurPrincipale: '#0ea5e9',
//             }
//           : {
//               type: 'CLIENT',
//               email: values.email,
//               motDePasse: values.password,
//               nomComplet,
//               entrepriseSlug: values.entrepriseSlug,
//             };

//       console.log('payload envoyé au backend =', payload);

//       await registerRequest(payload);

//       setSuccessMessage(
//         'Inscription réussie. Vous pouvez maintenant vous connecter.'
//       );

//       setTimeout(() => {
//         navigate('/auth/signin');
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
//         onSubmit={form.handleSubmit(onSubmit)}
//         className="block w-full space-y-5"
//       >
//         <div className="space-y-1 pb-3 text-center">
//           <h1 className="text-2xl font-semibold tracking-tight">S'inscrire</h1>
//           <p className="text-sm text-muted-foreground">
//         Créez votre compte pour commencer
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

//         <div className="space-y-2">
//           {/* <label className="text-sm font-medium">Type de compte</label> */}
//           {/* <select
//             value={typeCompte}
//             onChange={(e) => setTypeCompte(e.target.value)}
//             className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
//           >
//             <option value="CLIENT">Client</option>
//             <option value="ENTREPRISE">Entreprise</option>
//           </select> */}
//         </div>

//         {typeCompte === 'CLIENT' && (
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
//         )}

//         {typeCompte === 'ENTREPRISE' && (
//           <FormField
//             control={form.control}
//             name="nomComplet"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>Nom complet</FormLabel>
//                 <FormControl>
//                   <Input
//                     placeholder="Nom complet du responsable"
//                     {...field}
//                     value={field.value || ''}
//                   />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />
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
//               <FormLabel>Mot de passe </FormLabel>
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

//         {typeCompte === 'CLIENT' && (
//           <FormField
//             control={form.control}
//             name="entrepriseSlug"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>Slug entreprise</FormLabel>
//                 <FormControl>
//                   <Input
//                     placeholder="Entrez le slug de l'entreprise"
//                     {...field}
//                     value={field.value || ''}
//                   />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />
//         )}

//         {typeCompte === 'ENTREPRISE' && (
//           <>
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
// la politique de confidentialité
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
//             'Create Account'
//           )}
//         </Button>

//         <div className="text-center text-sm text-muted-foreground">
//          Vous avez déjà un compte ? {' '}
//           <Link
//             to="/auth/signin"
//             className="text-sm font-semibold text-foreground hover:text-primary"
//           >
//              Se connecter
//           </Link>
//         </div>
//       </form>
//     </Form>
//   );
// }
import { useState , useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  Check,
  Eye,
  EyeOff,
  LoaderCircleIcon,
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

export function SignUpPage() {
  const navigate = useNavigate();
  const { entrepriseSlug: entrepriseSlugFromUrl } = useParams();
  const isClientSignup = !!entrepriseSlugFromUrl;
  useEffect(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('entrepriseId');
    localStorage.removeItem('clientId');
  }, []);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const form = useForm({
    resolver: zodResolver(
      getSignupSchema(isClientSignup ? 'CLIENT' : 'ENTREPRISE')
    ),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      firstName: '',
      lastName: '',
      nomComplet: '',
      terms: false,
      entrepriseSlug: entrepriseSlugFromUrl || '',
      nomEntreprise: '',
      slug: '',
    },
  });
  useEffect(() => {
  if (entrepriseSlugFromUrl) {
    form.setValue('entrepriseSlug', entrepriseSlugFromUrl);
  }
}, [entrepriseSlugFromUrl, form]);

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
            couleurPrincipale: '#0ea5e9',
          };

      console.log('payload envoyé au backend =', payload);

      await registerRequest(payload);

      setSuccessMessage(
        'Inscription réussie. Vous pouvez maintenant vous connecter.'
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

  return (
    <Form {...form}>
      <form
onSubmit={form.handleSubmit(
  onSubmit,
  (errors) => {
    console.log('Erreurs validation signup:', errors);
  }
)}
        className="block w-full space-y-5"
      >
        <div className="space-y-1 pb-3 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            {isClientSignup ? "Inscription Client" : "Inscription Entreprise"}
          </h1>
          <p className="text-sm text-muted-foreground">
            Créez votre compte pour commencer
          </p>
        </div>

        {error && (
          <Alert
            variant="destructive"
            appearance="light"
            onClose={() => setError(null)}
          >
            <AlertIcon>
              <AlertCircle />
            </AlertIcon>
            <AlertTitle>{error}</AlertTitle>
          </Alert>
        )}

        {successMessage && (
          <Alert appearance="light" onClose={() => setSuccessMessage(null)}>
            <AlertIcon>
              <Check />
            </AlertIcon>
            <AlertTitle>{successMessage}</AlertTitle>
          </Alert>
        )}

        {isClientSignup ? (
          <>
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Prénom</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Entrez votre prénom"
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
                  <FormLabel>Nom</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Entrez votre nom"
                      {...field}
                      value={field.value || ''}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        ) : (
          <>
            <FormField
              control={form.control}
              name="nomComplet"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nom complet</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Nom complet du responsable"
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
                  <FormLabel>Nom entreprise</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Nom de votre entreprise"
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
                  <FormLabel>Slug entreprise</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="slug-entreprise"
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

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  placeholder="Your email address"
                  type="email"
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
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mot de passe</FormLabel>
              <div className="relative">
                <Input
                  placeholder="Create a password"
                  type={passwordVisible ? 'text' : 'password'}
                  {...field}
                  value={field.value || ''}
                />
                <Button
                  type="button"
                  variant="ghost"
                  mode="icon"
                  onClick={() => setPasswordVisible(!passwordVisible)}
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                >
                  {passwordVisible ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirmer le mot de passe</FormLabel>
              <div className="relative">
                <Input
                  placeholder="Confirm your password"
                  type={confirmPasswordVisible ? 'text' : 'password'}
                  {...field}
                  value={field.value || ''}
                />
                <Button
                  type="button"
                  variant="ghost"
                  mode="icon"
                  onClick={() =>
                    setConfirmPasswordVisible(!confirmPasswordVisible)
                  }
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                >
                  {confirmPasswordVisible ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="terms"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-0.5 space-y-0 rounded-md">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel className="text-sm text-muted-foreground">
                  J’accepte{' '}
                  <Link
                    to="#"
                    className="text-sm font-semibold text-foreground hover:text-primary"
                  >
                    la politique de confidentialité
                  </Link>
                </FormLabel>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isProcessing}>
          {isProcessing ? (
            <span className="flex items-center gap-2">
              <LoaderCircleIcon className="h-4 w-4 animate-spin" />
              Creating account...
            </span>
          ) : (
            "Créer un compte"
          )}
        </Button>

        <div className="text-center text-sm text-muted-foreground">
          Vous avez déjà un compte ?{' '}
          <Link
            to={
              isClientSignup
                ? `/${entrepriseSlugFromUrl}/auth/signin`
                : '/auth/signin'
            }
            className="text-sm font-semibold text-foreground hover:text-primary"
          >
            Se connecter
          </Link>
        </div>
      </form>
    </Form>
  );
}