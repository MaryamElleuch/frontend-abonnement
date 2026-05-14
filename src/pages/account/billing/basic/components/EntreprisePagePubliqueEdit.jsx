
// import { useEffect, useState } from 'react';
// import { Eye, ExternalLink, Save, Palette, Image, Info } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent } from '@/components/ui/card';
// import {
//   getMyEntreprise,
//   updateMyEntreprise,
// } from '@/services/entrepriseService';

// const hexToRgba = (hex, opacity = 1) => {
//   if (!hex || typeof hex !== 'string') {
//     return `rgba(37, 99, 235, ${opacity})`;
//   }

//   const cleanHex = hex.replace('#', '');

//   if (cleanHex.length !== 6) {
//     return `rgba(37, 99, 235, ${opacity})`;
//   }

//   const r = parseInt(cleanHex.substring(0, 2), 16);
//   const g = parseInt(cleanHex.substring(2, 4), 16);
//   const b = parseInt(cleanHex.substring(4, 6), 16);

//   return `rgba(${r}, ${g}, ${b}, ${opacity})`;
// };

// const EntreprisePagePubliqueEdit = () => {
//   const [form, setForm] = useState({
//     nom: '',
//     slug: '',
//     description: '',
//     logo: '',
//     couleurPrincipale: '#2563eb',
//   });

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [message, setMessage] = useState('');
//   const [error, setError] = useState('');

//   const gradientColor = `linear-gradient(135deg, ${hexToRgba(form.couleurPrincipale, 0.95)}, ${hexToRgba(form.couleurPrincipale, 0.65)})`;
//   const softGradient = `linear-gradient(135deg, ${hexToRgba(form.couleurPrincipale, 0.15)}, ${hexToRgba(form.couleurPrincipale, 0.05)})`;

//   useEffect(() => {
//     fetchEntreprise();
//   }, []);

//  const fetchEntreprise = async () => {
//   try {
//     setLoading(true);
//     const data = await getMyEntreprise();

//     console.log('ENTREPRISE EDIT:', data);

//     setForm({
//       nom: data?.nom || '',
//       slug: data?.slug || '',
//       description: data?.description || '',
//       logo: data?.logo || '',
//       couleurPrincipale: data?.couleurPrincipale || '#2563eb',
//     });
//   } catch (err) {
//     console.error(err);
//     setError("Impossible de charger les informations de l'entreprise.");
//   } finally {
//     setLoading(false);
//   }
// };
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setSaving(true);
//       setMessage('');
//       setError('');

//       await updateMyEntreprise({
//         nom: form.nom,
//         description: form.description,
//         logo: form.logo,
//         couleurPrincipale: form.couleurPrincipale,
//       });

//       setMessage('Page publique mise à jour avec succès.');
//     } catch (err) {
//       console.error(err);
//       setError('Erreur lors de la mise à jour.');
//     } finally {
//       setSaving(false);
//     }
//   };

//   const openPublicPage = () => {
//     if (form.slug) {
//       window.open(`/${form.slug}`, '_blank');
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center">
//         <div className="text-center">
//           <div
//             className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-t-transparent"
//             style={{
//               borderColor: form.couleurPrincipale,
//               borderTopColor: 'transparent',
//             }}
//           />
//           <p className="text-gray-500">Chargement...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
//       <div className="mx-auto max-w-6xl">
//         <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900">Page publique</h1>
//             <p className="mt-1 text-sm text-gray-500">
//               Personnalisez l'apparence de votre page publique
//             </p>
//           </div>

//           <div className="flex gap-3">
//             <Button
//               type="button"
//               variant="outline"
//               onClick={openPublicPage}
//               className="rounded-xl border-gray-300 bg-white hover:bg-gray-50"
//             >
//               <ExternalLink className="mr-2 h-4 w-4" />
//               Voir la page
//             </Button>

//             <Button
//               type="submit"
//               form="public-page-form"
//               disabled={saving}
//               className="rounded-xl text-white shadow-md transition-all hover:shadow-lg"
//               style={{ background: gradientColor }}
//             >
//               <Save className="mr-2 h-4 w-4" />
//               {saving ? 'Enregistrement...' : 'Enregistrer'}
//             </Button>
//           </div>
//         </div>

//         <Card className="overflow-hidden rounded-2xl border-0 shadow-xl">
//           <div className="border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white px-6 py-4">
//             <div className="flex items-center gap-2">
//               <Palette className="h-5 w-5" style={{ color: form.couleurPrincipale }} />
//               <h2 className="text-lg font-semibold text-gray-900">
//                 Personnalisation de votre page
//               </h2>
//             </div>
//           </div>

//           <CardContent className="p-0">
//             <div className="grid lg:grid-cols-2">
//               <div className="border-r border-gray-200 p-6">
//                 {message && (
//                   <div className="mb-6 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700 ring-1 ring-green-200">
//                     ✅ {message}
//                   </div>
//                 )}

//                 {error && (
//                   <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
//                     ❌ {error}
//                   </div>
//                 )}

//                 <form
//                   id="public-page-form"
//                   onSubmit={handleSubmit}
//                   className="space-y-5"
//                 >
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700">
//                       <div className="flex items-center gap-2">
//                         <Image className="h-4 w-4" />
//                         URL du logo
//                       </div>
//                     </label>
//                     <input
//                       name="logo"
//                       value={form.logo}
//                       onChange={handleChange}
//                       className="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-gray-900 transition-all focus:bg-white focus:outline-none focus:ring-2"
//                       style={{
//                         '--tw-ring-color': hexToRgba(form.couleurPrincipale, 0.25),
//                       }}
//                       placeholder="https://exemple.com/logo.png"
//                     />
//                   </div>

//                   <div className="space-y-3">
//                     <label className="block text-sm font-medium text-gray-700">
//                       Couleur principale
//                     </label>

//                     <div className="max-w-sm">
//                       <label className="text-xs text-gray-500">Principale</label>
//                       <div className="mt-1 flex items-center gap-2">
//                         <div
//                           className="h-10 w-10 rounded-lg shadow-sm"
//                           style={{ backgroundColor: form.couleurPrincipale }}
//                         />
//                         <input
//                           type="color"
//                           name="couleurPrincipale"
//                           value={form.couleurPrincipale}
//                           onChange={handleChange}
//                           className="h-10 flex-1 cursor-pointer rounded-lg border border-gray-200 bg-white p-1"
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   <div className="pt-4">
//                     <div
//                       className="rounded-lg p-3"
//                       style={{ background: softGradient }}
//                     >
//                       <div className="flex items-start gap-2">
//                         <Info
//                           className="mt-0.5 h-4 w-4"
//                           style={{ color: form.couleurPrincipale }}
//                         />
//                         <p
//                           className="text-xs"
//                           style={{ color: form.couleurPrincipale }}
//                         >
//                           Cette couleur sera utilisée sur votre page publique pour les boutons et les dégradés.
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </form>
//               </div>

//               <div className="bg-gray-50 p-6">
//                 <div className="mb-4 flex items-center gap-2">
//                   <Eye className="h-4 w-4 text-gray-500" />
//                   <h3 className="font-semibold text-gray-900">
//                     Aperçu en direct
//                   </h3>
//                   <span className="ml-auto text-xs text-gray-400">
//                     {form.nom || 'Votre entreprise'}
//                   </span>
//                 </div>

//                 <div className="rounded-xl bg-white shadow-md">
//                   <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
//                     <div className="flex items-center gap-3">
//                       {form.logo ? (
//                         <img
//                           src={form.logo}
//                           alt={form.nom}
//                           className="h-8 w-8 rounded-lg object-contain"
//                         />
//                       ) : (
//                         <div
//                           className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-white"
//                           style={{ background: gradientColor }}
//                         >
//                           {form.nom?.charAt(0) || 'E'}
//                         </div>
//                       )}

//                       <div>
//                         <p className="text-sm font-semibold text-gray-900">
//                           {form.nom || 'Nom entreprise'}
//                         </p>
//                         <p className="text-xs text-gray-400">Officiel</p>
//                       </div>
//                     </div>

//                     <button
//                       className="rounded-lg px-3 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
//                       style={{ background: gradientColor }}
//                     >
//                       S'inscrire
//                     </button>
//                   </div>

//                   <div className="p-5">
//                     <div className="text-center">
//                       <div
//                         className="mb-3 inline-block rounded-full px-3 py-1 text-xs font-medium"
//                         style={{
//                           backgroundColor: hexToRgba(form.couleurPrincipale, 0.08),
//                           color: form.couleurPrincipale,
//                         }}
//                       >
//                         Présentation
//                       </div>

//                       <h2 className="mb-3 text-xl font-bold text-gray-900">
//                         Bienvenue chez{' '}
//                         <span style={{ color: form.couleurPrincipale }}>
//                           {form.nom || 'votre entreprise'}
//                         </span>
//                       </h2>

//                       <p className="text-sm text-gray-600">
//                         {form.description ||
//                           'Découvrez nos offres et services adaptés à vos besoins'}
//                       </p>

//                       <div className="mt-4 flex justify-center gap-2">
//                         <button
//                           className="rounded-lg px-4 py-1.5 text-sm font-medium text-white transition-all hover:shadow-md"
//                           style={{ background: gradientColor }}
//                         >
//                           Voir les offres
//                         </button>

//                         <button className="rounded-lg border border-gray-200 bg-white px-4 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50">
//                           Connexion
//                         </button>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-3 gap-3 border-t border-gray-100 p-4">
//                     <div className="text-center">
//                       <p className="text-lg font-bold text-gray-900">128</p>
//                       <p className="text-xs text-gray-400">Clients</p>
//                     </div>
//                     <div className="text-center">
//                       <p className="text-lg font-bold text-gray-900">42</p>
//                       <p className="text-xs text-gray-400">Contrats</p>
//                     </div>
//                     <div className="text-center">
//                       <p className="text-lg font-bold text-gray-900">24K€</p>
//                       <p className="text-xs text-gray-400">Revenus</p>
//                     </div>
//                   </div>

//                   <div className="border-t border-gray-100 bg-gray-50/50 p-4">
//                     <h3 className="mb-3 text-center text-sm font-semibold text-gray-900">
//                       Offres populaires
//                     </h3>

//                     <div className="grid grid-cols-3 gap-2">
//                       {['Basic', 'Premium', 'Pro'].map((name, index) => (
//                         <div
//                           key={name}
//                           className="rounded-lg bg-white p-3 text-center shadow-sm"
//                         >
//                           <div
//                             className="mx-auto mb-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium"
//                             style={{
//                               backgroundColor: hexToRgba(form.couleurPrincipale, 0.08),
//                               color: form.couleurPrincipale,
//                             }}
//                           >
//                             {name}
//                           </div>

//                           <p className="text-xs text-gray-500">À partir de</p>
//                           <p className="text-sm font-bold text-gray-900">
//                             {index === 0 ? '29€' : index === 1 ? '49€' : '99€'}
//                           </p>

//                           <button
//                             className="mt-2 w-full rounded-lg px-2 py-1 text-xs font-medium transition-all"
//                             style={{
//                               background: index === 1 ? gradientColor : 'white',
//                               color: index === 1 ? 'white' : form.couleurPrincipale,
//                               border: `1px solid ${form.couleurPrincipale}`,
//                             }}
//                           >
//                             Choisir
//                           </button>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// };

// export default EntreprisePagePubliqueEdit;
import { useEffect, useState } from 'react';
import {
  ExternalLink,
  Save,
  Palette,
  Image,
  Info,
  Sparkles,
  Eye,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  getMyEntreprise,
  updateMyEntreprise,
} from '@/services/entrepriseService';

const API_URL = 'http://localhost:3000';

const getLogoSrc = (logo) => {
  if (!logo) return '/media/app/bws.jpg';
  if (logo.startsWith('http')) return logo;
  if (logo.startsWith('/uploads')) return `${API_URL}${logo}`;
  return logo;
};

const hexToRgba = (hex, opacity = 1) => {
  if (!hex || typeof hex !== 'string') return `rgba(37, 99, 235, ${opacity})`;

  const cleanHex = hex.replace('#', '');
  if (cleanHex.length !== 6) return `rgba(37, 99, 235, ${opacity})`;

  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

const EntreprisePagePubliqueEdit = () => {
  const [form, setForm] = useState({
    nom: '',
    slug: '',
    description: '',
    logo: '',
    couleurPrincipale: '#2563eb',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const gradientColor = `linear-gradient(135deg, ${hexToRgba(
    form.couleurPrincipale,
    0.95
  )}, ${hexToRgba(form.couleurPrincipale, 0.65)})`;

  const softGradient = `linear-gradient(135deg, ${hexToRgba(
    form.couleurPrincipale,
    0.13
  )}, ${hexToRgba(form.couleurPrincipale, 0.04)})`;

  useEffect(() => {
    fetchEntreprise();
  }, []);

  const fetchEntreprise = async () => {
    try {
      setLoading(true);
      const data = await getMyEntreprise();

      setForm({
        nom: data?.nom || '',
        slug: data?.slug || '',
        description: data?.description || '',
        logo: data?.logo || '',
        couleurPrincipale: data?.couleurPrincipale || '#2563eb',
      });
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les informations de l'entreprise.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage('');
      setError('');

      await updateMyEntreprise({
        nom: form.nom,
        description: form.description,
        logo: form.logo,
        couleurPrincipale: form.couleurPrincipale,
      });

      setMessage('Page publique mise à jour avec succès.');
    } catch (err) {
      console.error(err);
      setError('Erreur lors de la mise à jour.');
    } finally {
      setSaving(false);
    }
  };

  const openPublicPage = () => {
    if (form.slug) {
      window.open(`/${form.slug}`, '_blank');
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div
            className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-t-transparent"
            style={{
              borderColor: form.couleurPrincipale,
              borderTopColor: 'transparent',
            }}
          />
          <p className="text-gray-500">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div
              className="mb-3 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
              style={{
                background: softGradient,
                color: form.couleurPrincipale,
              }}
            >
              <Sparkles className="h-4 w-4" />
              Personnalisation
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-950">
              Page publique
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Gérez l’apparence de votre page publique avec une seule couleur.
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={openPublicPage}
              className="rounded-2xl border-slate-200 bg-white px-5 shadow-sm"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Voir la page
            </Button>

            <Button
              type="submit"
              form="public-page-form"
              disabled={saving}
              className="rounded-2xl px-6 text-white shadow-lg transition-all hover:scale-[1.02]"
              style={{ background: gradientColor }}
            >
              <Save className="mr-2 h-4 w-4" />
              {saving ? 'Enregistrement...' : 'Enregistrer'}
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden rounded-[32px] border-0 bg-white shadow-2xl shadow-slate-200/70">
          <CardContent className="p-0">
            <div
              className="relative overflow-hidden px-8 py-8"
              style={{ background: softGradient }}
            >
              <div
                className="absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl"
                style={{
                  backgroundColor: hexToRgba(form.couleurPrincipale, 0.18),
                }}
              />

              <div className="relative flex items-center gap-4">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg"
                  style={{ background: gradientColor }}
                >
                  <Palette className="h-7 w-7" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-950">
                    Apparence de votre marque
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Logo, couleur principale et aperçu en direct dans un seul espace.
                  </p>
                </div>
              </div>
            </div>

            <form id="public-page-form" onSubmit={handleSubmit} className="p-8">
              {message && (
                <div className="mb-6 rounded-2xl bg-green-50 px-5 py-4 text-sm font-medium text-green-700 ring-1 ring-green-200">
                  ✅ {message}
                </div>
              )}

              {error && (
                <div className="mb-6 rounded-2xl bg-red-50 px-5 py-4 text-sm font-medium text-red-700 ring-1 ring-red-200">
                  ❌ {error}
                </div>
              )}

              <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    <span className="flex items-center gap-2">
                      <Image className="h-4 w-4" />
                      URL du logo
                    </span>
                  </label>

                  <input
                    name="logo"
                    value={form.logo}
                    onChange={handleChange}
                    className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 text-sm text-slate-900 outline-none transition-all focus:bg-white focus:ring-4"
                    style={{
                      '--tw-ring-color': hexToRgba(form.couleurPrincipale, 0.18),
                    }}
                    placeholder="/uploads/logos/logo.png"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Couleur principale
                  </label>

                  <div className="flex h-14 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3">
                    <div
                      className="h-10 w-10 rounded-xl shadow-sm ring-1 ring-black/5"
                      style={{ backgroundColor: form.couleurPrincipale }}
                    />

                    <input
                      type="color"
                      name="couleurPrincipale"
                      value={form.couleurPrincipale}
                      onChange={handleChange}
                      className="h-10 flex-1 cursor-pointer rounded-xl border-0 bg-transparent"
                    />
                  </div>
                </div>
              </div>

              <div
                className="mt-6 rounded-2xl p-4"
                style={{ background: softGradient }}
              >
                <div className="flex items-start gap-3">
                  <Info
                    className="mt-0.5 h-5 w-5"
                    style={{ color: form.couleurPrincipale }}
                  />
                  <p
                    className="text-sm font-medium"
                    style={{ color: form.couleurPrincipale }}
                  >
                    Cette couleur sera utilisée automatiquement pour les boutons,
                    les badges, les dégradés et les accents de votre page publique.
                  </p>
                </div>
              </div>

              <div className="mt-8 overflow-hidden rounded-[28px] border border-slate-100 bg-slate-50 shadow-inner">
                <div className="flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4 text-slate-500" />
                    <p className="font-semibold text-slate-900">
                      Aperçu en direct
                    </p>
                  </div>

                  <span className="text-xs font-medium text-slate-400">
                    {form.nom || 'Votre entreprise'}
                  </span>
                </div>

                <div className="bg-white">
                  <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                    <div className="flex items-center gap-3">
                      {form.logo ? (
                        <img
                          src={getLogoSrc(form.logo)}
                          alt={form.nom || 'Logo entreprise'}
                          className="h-11 w-11 rounded-2xl object-contain ring-1 ring-slate-100"
                        />
                      ) : (
                        <div
                          className="flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-bold text-white"
                          style={{ background: gradientColor }}
                        >
                          {form.nom?.charAt(0) || 'E'}
                        </div>
                      )}

                      <div>
                        <p className="font-bold text-slate-950">
                          {form.nom || 'Nom entreprise'}
                        </p>
                        <p className="text-xs text-slate-400">
                          Plateforme officielle
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="rounded-2xl px-5 py-2 text-sm font-semibold text-white shadow-md"
                      style={{ background: gradientColor }}
                    >
                      S'inscrire
                    </button>
                  </div>

                  <div className="relative overflow-hidden px-8 py-12 text-center">
                    <div
                      className="absolute left-1/2 top-8 h-40 w-40 -translate-x-1/2 rounded-full blur-3xl"
                      style={{
                        backgroundColor: hexToRgba(form.couleurPrincipale, 0.12),
                      }}
                    />

                    <div className="relative">
                      <div
                        className="mb-4 inline-flex rounded-full px-4 py-2 text-xs font-bold"
                        style={{
                          backgroundColor: hexToRgba(form.couleurPrincipale, 0.08),
                          color: form.couleurPrincipale,
                        }}
                      >
                        Présentation
                      </div>

                      <h3 className="text-3xl font-extrabold tracking-tight text-slate-950">
                        Bienvenue chez{' '}
                        <span style={{ color: form.couleurPrincipale }}>
                          {form.nom || 'votre entreprise'}
                        </span>
                      </h3>

                      <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600">
                        {form.description ||
                          'Découvrez nos offres et services adaptés à vos besoins.'}
                      </p>

                      <div className="mt-7 flex justify-center gap-3">
                        <button
                          type="button"
                          className="rounded-2xl px-6 py-3 text-sm font-semibold text-white shadow-lg"
                          style={{ background: gradientColor }}
                        >
                          Voir les offres
                        </button>

                        <button
                          type="button"
                          className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700"
                        >
                          Connexion
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 border-t border-slate-100">
                    {[
                      ['128', 'Clients'],
                      ['42', 'Contrats'],
                      ['24K€', 'Revenus'],
                    ].map(([value, label]) => (
                      <div key={label} className="p-5 text-center">
                        <p className="text-xl font-extrabold text-slate-950">
                          {value}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EntreprisePagePubliqueEdit;