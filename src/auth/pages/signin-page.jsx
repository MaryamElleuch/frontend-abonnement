import { useEffect, useState } from 'react';
import { useAuth } from '@/auth/providers/AuthProvider';
import { loginRequest } from '@/auth/lib/authService';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  Check,
  Eye,
  EyeOff,
  LoaderCircleIcon,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import {
  Link,
  useNavigate,
  useSearchParams,
  useParams,
} from 'react-router-dom';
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
import { getSigninSchema } from '../forms/signin-schema';

export function SignInPage() {
  const [searchParams] = useSearchParams();
  const { entrepriseSlug: entrepriseSlugFromUrl } = useParams();
  const isClientLogin = !!entrepriseSlugFromUrl;
  const navigate = useNavigate();
  const { login, logout, isAuthenticated, user, role } = useAuth();

  // const [typeCompte, setTypeCompte] = useState('ADMINISTRATEUR');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // useEffect(() => {
  //   console.log('SignInPage - isAuthenticated changed:', isAuthenticated);
  //   console.log('SignInPage - user:', user);
  //   console.log('SignInPage - role:', role);

  //   if (isAuthenticated && user) {
  //     redirectByRole(role);
  //   }
  // }, [isAuthenticated, user, role]);
//   useEffect(() => {
//   logout() ; 
// }, []);
// useEffect(() => {
//   localStorage.removeItem('accessToken');
//   localStorage.removeItem('entrepriseId');
//   localStorage.removeItem('clientId');
//   localStorage.removeItem('entrepriseNom');
//   localStorage.removeItem('currentEntrepriseNom');
//   localStorage.removeItem('entrepriseSlug');
// }, []);

  useEffect(() => {
    const pwdReset = searchParams.get('pwd_reset');
    const errorParam = searchParams.get('error');
    const errorDescription = searchParams.get('error_description');

    if (pwdReset === 'success') {
      setSuccessMessage(
        'Your password has been successfully reset. You can now sign in with your new password.',
      );
    }

    if (errorParam) {
      setError(errorDescription || 'Authentication error. Please try again.');
    }
  }, [searchParams]);

  const form = useForm({
    resolver: zodResolver(getSigninSchema()),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true,
      // entrepriseSlug: '',
    },
  });

  const redirectByRole = (role) => {
    console.log('=== REDIRECTION ===');
    console.log('Rôle reçu pour redirection:', role);

    if (role === 'ADMINISTRATEUR') {
      navigate('/store-admin/dashboard', { replace: true });
      return;
    }

    if (role === 'PROPRIETAIRE') {
      navigate('/entreprise/dashboard', { replace: true });
      return;
    }

    if (role === 'CLIENT') {
      navigate('/client/dashboard', { replace: true });
      return;
    }

    logout();
    navigate('/auth/signin', { replace: true });
  };

//   async function onSubmit(values) {
//     try {
//       setIsProcessing(true);
//       setError(null);

// const entrepriseSlug = isClientLogin ? entrepriseSlugFromUrl : undefined;

//       const auth = await loginRequest({
//         email: values.email,
//         motDePasse: values.password,
//         entrepriseSlug,
//       });

//       console.log('auth complet =', auth);
//       console.log('user décodé =', auth.user);
//       console.log('role réel =', auth.user?.role);

//       const token = auth.access_token || auth.token || auth.accessToken;

//       if (token) {
//         localStorage.setItem('accessToken', token);
//       }

//       if (auth.user?.role === 'PROPRIETAIRE') {
//         const entrepriseId =
//           auth.user?.entrepriseId ||
//           auth.user?.entreprise?.id ||
//           auth.user?.id ||
//           auth.user?.sub;

//         if (entrepriseId) {
//           localStorage.setItem('entrepriseId', entrepriseId);
//           console.log('entrepriseId stocké =', entrepriseId);
//         } else {
//           console.error('❌ entrepriseId introuvable dans la réponse backend');
//         }
//       }

//       if (auth.user?.role === 'CLIENT') {
//         const clientId =
//           auth.user?.id ||
//           auth.user?.sub ||
//           auth.user?.userId;

//         console.log('auth.user complet =', auth.user);
//         console.log('clientId détecté =', clientId);

//         if (clientId) {
//           localStorage.setItem('clientId', clientId);
//           console.log('clientId stocké =', clientId);
//         } else {
//           console.error('❌ clientId introuvable dans la réponse backend');
//         }
//       }

// //       const userRole = auth.user?.role;
     
// // if (userRole === 'ADMINISTRATEUR') {
// //   navigate('/store-admin/dashboard', { replace: true });
// //   return;
// // }

// // if (userRole === 'PROPRIETAIRE') {
// //   navigate('/entreprise/dashboard', { replace: true });
// //   return;
// // }

// // if (userRole === 'CLIENT') {
// //   navigate('/client/dashboard', { replace: true });
// //   return;
// // }
// const userRole = auth.user?.role;

// if (isClientLogin && userRole !== 'CLIENT') {
//   logout();

//   localStorage.removeItem('accessToken');
//   localStorage.removeItem('entrepriseId');
//   localStorage.removeItem('clientId');

//   setError('Cette page de connexion est réservée aux clients.');
//   return;
// }
//       login(auth);


// if (userRole === 'ADMINISTRATEUR') {
//   navigate('/store-admin/dashboard', { replace: true });
//   return;
// }

// if (userRole === 'PROPRIETAIRE') {
//   navigate('/entreprise/dashboard', { replace: true });
//   return;
// }

// if (userRole === 'CLIENT') {
//   navigate('/client/dashboard', { replace: true });
//   return;
// }

// navigate('/auth/signin', { replace: true });
//     } catch (err) {
//       console.error('Full error object:', err);
//       console.error('Response data:', err.response?.data);
//       console.error('Response status:', err.response?.status);

//       const message =
//         err?.response?.data?.message ||
//         err?.message ||
//         'Une erreur est survenue';

//       setError(Array.isArray(message) ? message.join(', ') : message);
//     } finally {
//       setIsProcessing(false);
//     }
//   }
// async function onSubmit(values) {
//   try {
//     setIsProcessing(true);
//     setError(null);

//     const entrepriseSlug = isClientLogin ? entrepriseSlugFromUrl : undefined;

//     const auth = await loginRequest({
//       email: values.email,
//       motDePasse: values.password,
//       entrepriseSlug,
//     });

//     console.log('auth complet =', auth);
//     console.log('user décodé =', auth.user);
//     console.log('role réel =', auth.user?.role);

//     const userRole = auth.user?.role;

//     // 🔒 Si on est sur /SmartFit/auth/signin,
//     // seul le CLIENT peut se connecter
//     // if (isClientLogin && userRole !== 'CLIENT') {
//     //   logout();

//     //   localStorage.removeItem('accessToken');
//     //   localStorage.removeItem('entrepriseId');
//     //   localStorage.removeItem('clientId');

//     //   setError('Cette page de connexion est réservée aux clients.');
//     //   return;
//     // }
//     if (isClientLogin && userRole !== 'CLIENT') {
//   localStorage.removeItem('accessToken');
//   localStorage.removeItem('entrepriseId');
//   localStorage.removeItem('clientId');

//   setError('Cette page de connexion est réservée aux clients.');
//   return;
// }
//     // ✅ Maintenant seulement on stocke le token
//     const token = auth.access_token || auth.token || auth.accessToken;

//     if (token) {
//       localStorage.setItem('accessToken', token);
//     }

//     if (userRole === 'PROPRIETAIRE') {
//       const entrepriseId =
//         auth.user?.entrepriseId ||
//         auth.user?.entreprise?.id ||
//         auth.user?.id ||
//         auth.user?.sub;

//       if (entrepriseId) {
//         localStorage.setItem('entrepriseId', entrepriseId);
//       }
//     }

//     if (userRole === 'CLIENT') {
//       const clientId =
//         auth.user?.id ||
//         auth.user?.sub ||
//         auth.user?.userId;

//       if (clientId) {
//         localStorage.setItem('clientId', clientId);
//       }
//     }

//     login(auth);

//     if (userRole === 'ADMINISTRATEUR') {
//       navigate('/store-admin/dashboard', { replace: true });
//       return;
//     }

//     if (userRole === 'PROPRIETAIRE') {
//       navigate('/entreprise/dashboard', { replace: true });
//       return;
//     }

//     if (userRole === 'CLIENT') {
//       navigate('/client/dashboard', { replace: true });
//       return;
//     }

//     navigate('/auth/signin', { replace: true });
//   } catch (err) {
//     console.error('Full error object:', err);
//     console.error('Response data:', err.response?.data);
//     console.error('Response status:', err.response?.status);

//     const message =
//       err?.response?.data?.message ||
//       err?.message ||
//       'Une erreur est survenue';

//     setError(Array.isArray(message) ? message.join(', ') : message);
//   } finally {
//     setIsProcessing(false);
//   }
// }
async function onSubmit(values) {
  try {
    setIsProcessing(true);
    setError(null);

    const entrepriseSlug = isClientLogin ? entrepriseSlugFromUrl : undefined;

    const auth = await loginRequest({
      email: values.email,
      motDePasse: values.password,
      entrepriseSlug,
    });
    console.log('auth =', auth); // (debug)

    const userRole = auth.user?.role;
    const couleurEntreprise =
  auth.user?.entreprise?.couleurPrincipale ||
  auth.entreprise?.couleurPrincipale ||
  auth.user?.couleurPrincipale;

if (couleurEntreprise) {
  localStorage.setItem('entrepriseColor', couleurEntreprise);
  localStorage.setItem('couleurPrincipale', couleurEntreprise);

  console.log('✅ couleur entreprise stockée =', couleurEntreprise);
} else {
  console.warn('⚠️ aucune couleur trouvée dans auth');
}
    const entrepriseNom =
  auth.user?.entreprise?.nom ||
  auth.entreprise?.nom ||
  auth.user?.entrepriseNom ||
  auth.user?.entrepriseSlug ||
  '';

if (entrepriseNom) {
  localStorage.setItem('entrepriseNom', entrepriseNom);
  console.log('✅ entrepriseNom stocké =', entrepriseNom);
} else {
  console.warn('⚠️ aucun nom entreprise trouvé dans auth');
}
    // /SmartFit/auth/signin => seulement CLIENT
    // if (isClientLogin && userRole !== 'CLIENT') {
    //   localStorage.removeItem('accessToken');
    //   localStorage.removeItem('entrepriseId');
    //   localStorage.removeItem('clientId');

    //   setError('Cette page est réservée aux clients.');
    //   return;
    // }

    const userEntrepriseSlug =
  auth.user?.entreprise?.slug ||
  auth.entreprise?.slug ||
  auth.user?.entrepriseSlug;
if (userEntrepriseSlug) {
  localStorage.setItem('entrepriseSlug', userEntrepriseSlug);
}
if (userEntrepriseSlug || entrepriseSlugFromUrl) {
  localStorage.setItem(
    'lastEntrepriseSlug',
    userEntrepriseSlug || entrepriseSlugFromUrl
  );
}
if (isClientLogin) {
 if (userRole !== 'CLIENT' && userRole !== 'PROPRIETAIRE') {
  // localStorage.clear();
  const lastSlug = localStorage.getItem('lastEntrepriseSlug');

localStorage.clear();

if (lastSlug) {
  localStorage.setItem('lastEntrepriseSlug', lastSlug);
}
  setError('Cette page est réservée aux clients et à l’entreprise.');
  return;
}

  if (userEntrepriseSlug !== entrepriseSlugFromUrl) {
    // localStorage.clear();
    const lastSlug = localStorage.getItem('lastEntrepriseSlug');

localStorage.clear();

if (lastSlug) {
  localStorage.setItem('lastEntrepriseSlug', lastSlug);
}
    setError(`Vous ne pouvez pas vous connecter depuis la page de ${entrepriseSlugFromUrl}.`);
    return;
  }
}
    // /auth/signin => seulement ADMINISTRATEUR ou PROPRIETAIRE
    if (!isClientLogin && userRole === 'CLIENT') {
      // localStorage.removeItem('accessToken');
      // localStorage.removeItem('entrepriseId');
      // localStorage.removeItem('clientId');
      // localStorage.clear();
const lastSlug = localStorage.getItem('lastEntrepriseSlug');

localStorage.clear();

if (lastSlug) {
  localStorage.setItem('lastEntrepriseSlug', lastSlug);
}


if (lastSlug) {
  localStorage.setItem('lastEntrepriseSlug', lastSlug);
}

      setError('Les clients doivent se connecter depuis la page de leur entreprise.');
      return;
    }

    const token = auth.access_token || auth.token || auth.accessToken;

    if (token) {
      localStorage.setItem('accessToken', token);
    }

    if (userRole === 'PROPRIETAIRE') {
      const entrepriseId =
        auth.user?.entrepriseId ||
        auth.user?.entreprise?.id ||
        auth.user?.id ||
        auth.user?.sub;

      if (entrepriseId) {
        localStorage.setItem('entrepriseId', entrepriseId);
      }
    }

    if (userRole === 'CLIENT') {
      const clientId =
        auth.user?.id ||
        auth.user?.sub ||
        auth.user?.userId;

      if (clientId) {
        localStorage.setItem('clientId', clientId);
      }
    }

    login(auth);

    if (userRole === 'ADMINISTRATEUR') {
      navigate('/store-admin/dashboard', { replace: true });
      return;
    }

    if (userRole === 'PROPRIETAIRE') {
      navigate('/entreprise/dashboard', { replace: true });
      return;
    }

    if (userRole === 'CLIENT') {
  navigate('/client/plans', { replace: true });
      return;
    }

    navigate('/auth/signin', { replace: true });
  } catch (err) {
    const message =
      err?.response?.data?.message ||
      err?.message ||
      'Une erreur est survenue';

    setError(Array.isArray(message) ? message.join(', ') : message);
  } finally {
    setIsProcessing(false);
  }
}

  const handleChangeAccount = () => {
    logout();
    navigate('/auth/signin', { replace: true });
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="block w-full space-y-5"
      >
        <div className="space-y-1 pb-3 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Connexion </h1>
          <p className="text-sm text-muted-foreground">
            Connectez-vous avec vos identifiants.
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

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Your email" {...field} />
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
              <div className="flex items-center justify-between gap-2.5">
                <FormLabel>Password</FormLabel>
              </div>
              <div className="relative">
                <Input
                  placeholder="Your password"
                  type={passwordVisible ? 'text' : 'password'}
                  {...field}
                />

                <Button
                  type="button"
                  variant="ghost"
                  mode="icon"
                  onClick={() => setPasswordVisible(!passwordVisible)}
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                >
                  {passwordVisible ? (
                    <EyeOff className="text-muted-foreground" />
                  ) : (
                    <Eye className="text-muted-foreground" />
                  )}
                </Button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* <div className="space-y-2">
          <label className="text-sm font-medium">Type de compte</label>
          <select
            value={typeCompte}
            onChange={(e) => setTypeCompte(e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="ADMINISTRATEUR">Administrateur</option>
            <option value="PROPRIETAIRE">Entreprise</option>
            <option value="CLIENT">Client</option>
          </select>
        </div> */}

        {/* { !entrepriseSlugFromUrl && (
          <FormField
            control={form.control}
            name="entrepriseSlug"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Slug enterprise</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Required for client login"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )} */}

        {/* <FormField
          control={form.control}
          name="rememberMe"
          render={({ field }) => (
            <FormItem className="flex flex-col space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <FormLabel className="cursor-pointer text-sm font-normal">
                    Remember me
                  </FormLabel>
                </div>
                <Link
                  to="/auth/reset-password"
                  className="text-sm font-semibold text-foreground hover:text-primary"
                >
                  Forgot Password?
                </Link>
              </div>
            </FormItem>
          )}
        /> */}

        <Button type="submit" className="w-full" disabled={isProcessing}>
          {isProcessing ? (
            <span className="flex items-center gap-2">
              <LoaderCircleIcon className="h-4 w-4 animate-spin" />
              Loading...
            </span>
          ) : (
            'Se connecter'
          )}
        </Button>
{/* 
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleChangeAccount}
        >
          Change account
        </Button> */}
{/* 
        <div className="text-center text-sm text-muted-foreground">
          Vous n’avez pas de compte ?{' '}
          <Link
            to="/auth/signup"
            className="text-sm font-semibold text-foreground hover:text-primary"
          >
S’inscrire          </Link>
        </div> */}
        <div className="text-center text-sm text-muted-foreground">
  Vous n’avez pas de compte ?{' '}
  <Link
    to={
      isClientLogin
        ? `/${entrepriseSlugFromUrl}/auth/signup`
        : '/auth/signup'
    }
    className="text-sm font-semibold text-foreground hover:text-primary"
  >
    S’inscrire
  </Link>
</div>
      </form>
    </Form>
  );
}