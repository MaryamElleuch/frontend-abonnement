// 'use client';

// import { useEffect, useState } from 'react';
// import { SquarePen, Users, Mail, Phone, Calendar } from 'lucide-react';
// import { AvatarInput } from '@/partials/common/avatar-input';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Label } from '@/components/ui/label';
// import { Switch } from '@/components/ui/switch';
// import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
// import { toAbsoluteUrl } from '@/lib/helpers';

// // Nouvelle fonction à ajouter dans entrepriseService.js
// // (je te la donne après)

// const TeamInfo = ({ selectedClient, isClientMode = false }) => {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!selectedClient) {
//       setData(null);
//       setLoading(false);
//       return;
//     }

//     setLoading(true);
//     setData(selectedClient); // On reçoit déjà les données du client depuis le tableau
//     setLoading(false);
//   }, [selectedClient]);

//   if (loading) {
//     return <div className="p-8 text-center">Chargement...</div>;
//   }

//   if (!data) {
//     return (
//       <Card>
//         <CardHeader>
//           <CardTitle>Team Info</CardTitle>
//         </CardHeader>
//         <div className="p-12 text-center text-muted-foreground">
//           Sélectionnez un client pour voir ses informations
//         </div>
//       </Card>
//     );
//   }

//   return (
//     <Card className="min-w-full">
//       <CardHeader>
//         <div className="flex items-center justify-between">
//           <CardTitle className="flex items-center gap-2">
//             <Users className="size-5" />
//             {isClientMode ? 'Informations Client' : 'Team Info'}
//           </CardTitle>
//           <div className="flex items-center space-x-2">
//             <Label htmlFor="visible" className="text-sm">Visible to all</Label>
//             <Switch id="visible" size="sm" defaultChecked />
//           </div>
//         </div>
//       </CardHeader>

//       <CardContent className="p-0">
//         <Table className="align-middle text-sm">
//           <TableBody>
//             {/* Photo */}
//             <TableRow>
//               <TableCell className="py-4 text-secondary-foreground font-normal w-40">
//                 Photo
//               </TableCell>
//               <TableCell className="py-4">
//                 <AvatarInput 
//                   currentAvatar={data.avatar ? toAbsoluteUrl(data.avatar) : '/media/avatars/300-1.png'} 
//                   size="lg"
//                 />
//               </TableCell>
//               <TableCell className="text-center">
//                 <Button variant="ghost" size="icon">
//                   <SquarePen size={16} className="text-blue-500" />
//                 </Button>
//               </TableCell>
//             </TableRow>

//             {/* Nom complet */}
//             <TableRow>
//               <TableCell className="py-4 text-secondary-foreground font-normal">Nom complet</TableCell>
//               <TableCell className="py-4 font-medium">{data.nomComplet || '—'}</TableCell>
//               <TableCell className="text-center">
//                 <Button variant="ghost" size="icon">
//                   <SquarePen size={16} className="text-blue-500" />
//                 </Button>
//               </TableCell>
//             </TableRow>

//             {/* Email */}
//             <TableRow>
//               <TableCell className="py-4 text-secondary-foreground font-normal">Email</TableCell>
//               <TableCell className="py-4 font-medium">{data.email}</TableCell>
//               <TableCell className="text-center">
//                 <Button variant="ghost" size="icon">
//                   <SquarePen size={16} className="text-blue-500" />
//                 </Button>
//               </TableCell>
//             </TableRow>

//             {/* Téléphone */}
//             <TableRow>
//               <TableCell className="py-4 text-secondary-foreground font-normal">Téléphone</TableCell>
//               <TableCell className="py-4 font-medium">{data.tel || 'Non renseigné'}</TableCell>
//               <TableCell className="text-center">
//                 <Button variant="ghost" size="icon">
//                   <SquarePen size={16} className="text-blue-500" />
//                 </Button>
//               </TableCell>
//             </TableRow>

//             {/* Statut */}
//             <TableRow>
//               <TableCell className="py-4 text-secondary-foreground font-normal">Statut</TableCell>
//               <TableCell className="py-4">
//                 <Badge variant={data.statut === 'ACTIF' ? 'success' : 'secondary'}>
//                   {data.statut}
//                 </Badge>
//               </TableCell>
//               <TableCell />
//             </TableRow>

//             {/* Email vérifié */}
//             <TableRow>
//               <TableCell className="py-4 text-secondary-foreground font-normal">Email vérifié</TableCell>
//               <TableCell className="py-4">
//                 <Badge variant={data.emailVerifie ? 'success' : 'outline'}>
//                   {data.emailVerifie ? 'Oui' : 'Non'}
//                 </Badge>
//               </TableCell>
//               <TableCell />
//             </TableRow>

//             {/* Date d'inscription */}
//             <TableRow>
//               <TableCell className="py-4 text-secondary-foreground font-normal">Date d’inscription</TableCell>
//               <TableCell className="py-4 font-medium">
//                 {new Date(data.dateCreation).toLocaleDateString('fr-FR')}
//               </TableCell>
//               <TableCell />
//             </TableRow>
//           </TableBody>
//         </Table>
//       </CardContent>
//     </Card>
//   );
// };

// export { TeamInfo };
'use client';

import { useEffect, useState } from 'react';
import { SquarePen, Users, Mail, Phone, Calendar, CheckCircle, User, AtSign, Smartphone, Clock } from 'lucide-react';
import { AvatarInput } from '@/partials/common/avatar-input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { toAbsoluteUrl } from '@/lib/helpers';
import { motion } from 'framer-motion';

const TeamInfo = ({ selectedClient, isClientMode = false }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedClient) {
      setData(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setData(selectedClient);
    setLoading(false);
  }, [selectedClient]);

  if (loading) {
    return (
      <Card className="rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex items-center justify-center p-16">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-orange-100 border-t-orange-400"></div>
            <p className="text-sm text-gray-500">Chargement des informations...</p>
          </div>
        </div>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card className="rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col items-center justify-center p-16 text-center">
          <div className="mb-4 rounded-full bg-orange-50 p-4">
            <Users className="h-8 w-8 text-orange-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Aucun client sélectionné</h3>
          <p className="mt-1 text-sm text-gray-500">
            Cliquez sur un client dans la liste pour voir ses informations
          </p>
        </div>
      </Card>
    );
  }

  const infoCards = [
    { icon: User, label: "Nom complet", value: data.nomComplet || '—', color: "orange" },
    { icon: AtSign, label: "Email", value: data.email, color: "blue" },
    { icon: Smartphone, label: "Téléphone", value: data.tel || 'Non renseigné', color: "green" },
    { icon: Clock, label: "Date d'inscription", value: data.dateCreation ? new Date(data.dateCreation).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }) : '—', color: "purple" }
  ];

  const getColorClasses = (color) => {
    const colors = {
      orange: 'bg-orange-50 text-orange-500 group-hover:bg-orange-100',
      blue: 'bg-blue-50 text-blue-500 group-hover:bg-blue-100',
      green: 'bg-green-50 text-green-500 group-hover:bg-green-100',
      purple: 'bg-purple-50 text-purple-500 group-hover:bg-purple-100'
    };
    return colors[color] || colors.orange;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        {/* Header avec orange doux */}
        <div className="relative overflow-hidden bg-gradient-to-r from-orange-400 via-orange-500 to-amber-500 px-6 py-6">
          <div className="absolute inset-0 bg-white/5"></div>
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"></div>
          
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/15 p-2.5 backdrop-blur-sm">
                <Users className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">
                  {isClientMode ? 'Informations Client' : 'Informations Équipe'}
                </h2>
                <p className="mt-0.5 text-xs text-orange-100">
                  Détails et informations personnelles
                </p>
              </div>
            </div>
            
            <Badge className="bg-white/15 text-white border-0 backdrop-blur-sm px-3 py-1 text-xs">
              {data.statut === 'ACTIF' ? '✓ Actif' : '○ Inactif'}
            </Badge>
          </div>
        </div>

        {/* Section Profil */}
        <div className="border-b border-gray-100 bg-gray-50/30 px-6 py-5">
          <div className="flex flex-col items-start gap-5 md:flex-row md:items-center">
            <div className="relative">
              <AvatarInput
                currentAvatar={
                  data.avatar
                    ? toAbsoluteUrl(data.avatar)
                    : '/media/avatars/300-1.png'
                }
                size="lg"
                className="relative h-20 w-20 rounded-full border-2 border-white shadow-sm"
              />
              <div className="absolute -bottom-0.5 -right-0.5 rounded-full bg-green-500 p-1 ring-2 ring-white">
                <CheckCircle className="h-2.5 w-2.5 text-white" />
              </div>
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {data.nomComplet || 'Client'}
                  </h3>
                  <div className="mt-1 flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-gray-400" />
                    <p className="text-sm text-gray-500">{data.email}</p>
                  </div>
                </div>
                
                <Button 
                  variant="outline" 
                  size="sm"
                  className="rounded-lg border-gray-200 bg-white text-gray-600 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                >
                  <SquarePen className="mr-2 h-3.5 w-3.5" />
                  Modifier
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Cartes d'information */}
        <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 lg:grid-cols-4">
          {infoCards.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-lg border border-gray-100 bg-white p-4 transition-all duration-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm font-medium text-gray-900 line-clamp-2">
                    {item.value}
                  </p>
                </div>
                <div className={`ml-3 rounded-lg p-2 transition-all duration-200 ${getColorClasses(item.color)}`}>
                  <item.icon className="h-3.5 w-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Informations détaillées */}
        <div className="border-t border-gray-100 bg-gray-50/30 px-5 py-5">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Informations détaillées
          </h4>
          
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-lg bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-orange-50 p-2">
                  <CheckCircle className="h-3.5 w-3.5 text-orange-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Statut du compte</p>
                  <Badge 
                    variant={data.statut === 'ACTIF' ? 'default' : 'secondary'}
                    className={`mt-1 text-xs border-0 ${
                      data.statut === 'ACTIF' 
                        ? 'bg-green-50 text-green-700' 
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {data.statut === 'ACTIF' ? 'Actif' : 'Inactif'}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-purple-50 p-2">
                  <Calendar className="h-3.5 w-3.5 text-purple-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Date d'inscription</p>
                  <p className="mt-1 text-sm font-medium text-gray-900">
                    {data.dateCreation
                      ? new Date(data.dateCreation).toLocaleDateString('fr-FR', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric'
                        })
                      : '—'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export { TeamInfo };