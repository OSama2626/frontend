import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Admin/Sidebar';
import Navbar from '../../components/Navbar';
import { Edit2, Trash2, Eye, ChevronDown, ChevronUp } from 'lucide-react';

// Static data for Collaborateur forms
const oracleFunctions = ['ECT', 'EFT', 'CL', 'CTR', 'CRMV', 'CFT', 'DFT', 'Agent Technicien Stagiaire'];
const exercisedFunctions = ['CL', 'CTR', 'CRMV', 'CFT', 'DFT'];
const statusOptions = ['Opérationnel', 'En cours de formation', 'Retirer provisoirement', 'Retirer définitivement'];
const situationOptions = ['affecté', 'détaché'];
const motorTypes = ['locomotif', 'auto-motrice', 'rgvm'];
const habilitationLines = ['Ligne 1', 'Ligne 2', 'Ligne 3', 'Ligne 4', 'Ligne 5', 'Ligne 6', 'Ligne 7', 'Ligne 8','Ligne 9', 'Ligne 10', 'Ligne 11', 'Ligne 12', 'Ligne 13', 'Ligne 14',];
const habilitationSites = ['Site A', 'Site B', 'Site C', 'Site D','Site E', 'Site F', 'Site G', 'Site H','Site I', 'Site J', 'Site K', 'Site L'];
const motorEngines = {
  'locomotif': ['Locomotif 1', 'Locomotif 2', 'Locomotif 3', 'Locomotif 4', 'Locomotif 5', 'Locomotif 6', 'Locomotif 7', 'Locomotif 8', 'Locomotif 9', 'Locomotif 10', 'Locomotif 11', 'Locomotif 2', 'Locomotif 3', 'Locomotif 4', 'Locomotif 5', 'Locomotif 6', 'Locomotif 7', 'Locomotif 8', 'Locomotif 9', 'Locomotif 10', 'Locomotif 11'],
  'auto-motrice': ['Auto-motrice 1', 'Auto-motrice 2'],
  'rgvm': ['RGVM 1', 'RGVM 2', 'RGVM 3']
};


const allUsers = [
    // Admin
    {
      id: 1,
      profilePhoto: 'https://randomuser.me/api/portraits/men/1.jpg',
      employeeNumber: 'ADMIN001',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      password: 'password123',
      profil: 'Admin',
    },
    // Admin Etablissement
    {
      id: 2,
      profilePhoto: 'https://randomuser.me/api/portraits/women/2.jpg',
      employeeNumber: 'ADMETAB001',
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@example.com',
      password: 'password123',
      establishment: 'Etablissement A',
      profil: 'Admin Etablissement',
    },
    // Inspecteur
    {
      id: 3,
      profilePhoto: 'https://randomuser.me/api/portraits/men/3.jpg',
      employeeNumber: 'INSP001',
      firstName: 'Peter',
      lastName: 'Jones',
      email: 'peter.jones@example.com',
      password: 'password123',
      establishment: 'Etablissement B',
      center: 'Centre X',
      profil: 'Inspecteur',
    },
    // Responsable kn1
    {
      id: 4,
      profilePhoto: 'https://randomuser.me/api/portraits/women/4.jpg',
      employeeNumber: 'KN1-001',
      firstName: 'Mary',
      lastName: 'Williams',
      email: 'mary.williams@example.com',
      password: 'password123',
      function: 'Responsable Principal',
      establishment: 'Etablissement C',
      profil: 'Responsable kn1',
    },
    // Responsable kn2
    {
      id: 5,
      profilePhoto: 'https://randomuser.me/api/portraits/men/5.jpg',
      employeeNumber: 'KN2-001',
      firstName: 'David',
      lastName: 'Brown',
      email: 'david.brown@example.com',
      password: 'password123',
      function: 'Coordinateur',
      establishment: 'Etablissement D',
      center: 'Centre Y',
      profil: 'Responsable kn2',
    },
    // Responsable kn3
    {
        id: 6,
        profilePhoto: 'https://randomuser.me/api/portraits/women/6.jpg',
        employeeNumber: 'KN3-001',
        firstName: 'Susan',
        lastName: 'Davis',
        email: 'susan.davis@example.com',
        password: 'password123',
        function: 'Superviseur',
        establishment: 'Etablissement E',
        center: 'Centre Z',
        antenna: 'Antenne 1',
        profil: 'Responsable kn3',
    },
    // Collaborateur
    {
        id: 7,
        profilePhoto: 'https://randomuser.me/api/portraits/men/7.jpg',
        employeeNumber: 'COLLAB001',
        firstName: 'Michael',
        lastName: 'Miller',
        email: 'michael.miller@example.com',
        password: 'password123',
        department: 'Département Tech',
        service: 'Service Dev',
        function: 'Développeur',
        establishment: 'Etablissement F',
        center: 'Centre Alpha',
        antenna: 'Antenne 2',
        site: 'Site Principal',
        line: 'Ligne 5',
        profil: 'Collaborateur',
    },
];

const PAGE_SIZE = 10;

const UserManagement = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [filterName, setFilterName] = useState('');
  const [filterEmployeeNumber, setFilterEmployeeNumber] = useState('');
  const [filterProfil, setFilterProfil] = useState('');
  const [showViewModal, setShowViewModal] = useState(false);
  const [userToView, setUserToView] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [userToEdit, setUserToEdit] = useState(null);
  const [formData, setFormData] = useState({});
  const [imagePreview, setImagePreview] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [expandedSection, setExpandedSection] = useState('section1');
  const [selectedMotorType, setSelectedMotorType] = useState(null);

  const handleCheckboxChange = (type, value, isChecked) => {
    setFormData(prev => {
      const currentArray = prev[type] ? [...prev[type]] : [];
      if (isChecked) {
        return { ...prev, [type]: [...currentArray, value] };
      } else {
        return { ...prev, [type]: currentArray.filter(item => item !== value) };
      }
    });
  };

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const profils = useMemo(() => {
    const profilSet = new Set(allUsers.map((user) => user.profil));
    return Array.from(profilSet);
  }, []);

  const filteredUsers = useMemo(() => {
    return allUsers.filter((user) => {
      const fullName = (user.firstName + ' ' + user.lastName).toLowerCase();
      const nameMatch = fullName.includes(filterName.toLowerCase());
      const empNumMatch = user.employeeNumber.toLowerCase().includes(filterEmployeeNumber.toLowerCase());
      const profilMatch = filterProfil ? user.profil === filterProfil : true;
      return nameMatch && empNumMatch && profilMatch;
    });
  }, [filterName, filterEmployeeNumber, filterProfil]);

  const totalPages = Math.ceil(filteredUsers.length / PAGE_SIZE);

  const currentUsers = filteredUsers.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const openViewModal = (user) => {
    setUserToView(user);
    setShowViewModal(true);
  };

  const closeViewModal = () => {
    setUserToView(null);
    setShowViewModal(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, profilePhoto: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const openEditModal = (user) => {
    setUserToEdit(user);
    setFormData(user);
    setImagePreview(user.profilePhoto);
    setShowEditModal(true);
  };

  const closeEditModal = () => {
    setUserToEdit(null);
    setShowEditModal(false);
    setFormData({});
    setImagePreview(null);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    // Here you would handle the form submission, e.g., API call
    console.log("Updated user data:", formData);
    closeEditModal();
  };

  const openDeleteModal = (user) => {
    setUserToDelete(user);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setUserToDelete(null);
    setShowDeleteModal(false);
  };

  const confirmDelete = () => {
    console.log("Deleted user:", userToDelete);
    closeDeleteModal();
  };

  const renderEditModalContent = () => {
    if (!userToEdit) return null;

    const commonFields = (
      <>
        <div className="col-span-2 flex justify-center mb-4">
            <div className="relative">
                <img src={imagePreview || 'https://via.placeholder.com/150'} alt="Profile Preview" className="w-32 h-32 rounded-full border-4 border-gray-200" />
                <label htmlFor="profilePhotoInput" className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700">
                    <Edit2 size={16} />
                    <input id="profilePhotoInput" type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
            </div>
        </div>
        <div>
          <label className="block mb-1">Prénom</label>
          <input type="text" name="firstName" value={formData.firstName || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div>
          <label className="block mb-1">Nom</label>
          <input type="text" name="lastName" value={formData.lastName || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div>
          <label className="block mb-1">Matricule</label>
          <input type="text" name="employeeNumber" value={formData.employeeNumber || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div>
          <label className="block mb-1">Email</label>
          <input type="email" name="email" value={formData.email || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div className="relative">
          <label className="block mb-1">Mot de passe</label>
          <input type={showPassword ? 'text' : 'password'} name="password" onChange={handleInputChange} className="w-full px-3 py-2 border rounded" placeholder="Nouveau mot de passe" />
        </div>
      </>
    );

    switch (userToEdit.profil) {
      case 'Admin':
      case 'Admin Etablissement':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {commonFields}
            <div>
              <label className="block mb-1">Établissement</label>
              <input type="text" name="establishment" value={formData.establishment || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" />
            </div>
          </div>
        );
      case 'Inspecteur':
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {commonFields}
                <div>
                    <label className="block mb-1">Fonction</label>
                    <input type="text" name="function" value={formData.function || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" />
                </div>
                <div>
                    <label className="block mb-1">Département</label>
                    <input type="text" name="department" value={formData.department || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" />
                </div>
                <div>
                    <label className="block mb-1">Service</label>
                    <input type="text" name="service" value={formData.service || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" />
                </div>
            </div>
        );
      case 'Responsable kn1':
      case 'Responsable kn3': // KN3 has the same fields as KN1
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {commonFields}
                <div><label className="block mb-1">Fonction</label><input type="text" name="function" value={formData.function || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block mb-1">Établissement</label><input type="text" name="establishment" value={formData.establishment || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block mb-1">Centre</label><input type="text" name="center" value={formData.center || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block mb-1">Antenne</label><input type="text" name="antenna" value={formData.antenna || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" /></div>
            </div>
        );
      case 'Responsable kn2':
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {commonFields}
                <div><label className="block mb-1">Fonction</label><input type="text" name="function" value={formData.function || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block mb-1">Établissement</label><input type="text" name="establishment" value={formData.establishment || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block mb-1">Centre</label><input type="text" name="center" value={formData.center || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" /></div>
            </div>
        );
      case 'Collaborateur':
        return (
            <>
                {/* Section 1 */}
                <div className="mb-6 border-b pb-4">
                  <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleSection('section1')}>
                    <h3 className="text-lg font-semibold">Informations de base</h3>
                    {expandedSection === 'section1' ? <ChevronUp /> : <ChevronDown />}
                  </div>
                  {expandedSection === 'section1' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        {commonFields}
                        <div><label className="block mb-1">Date de naissance</label><input type="date" name="birthDate" value={formData.birthDate || ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded" /></div>
                        <div><label className="block mb-1">Fonction sur Oracle</label><select name="oracleFunction" value={formData.oracleFunction} onChange={handleInputChange} className="w-full px-3 py-2 border rounded"><option value="">Sélectionner</option>{oracleFunctions.map(func => (<option key={func} value={func}>{func}</option>))}</select></div>
                        <div><label className="block mb-1">Fonction exercée</label><select name="exercisedFunction" value={formData.exercisedFunction} onChange={handleInputChange} className="w-full px-3 py-2 border rounded"><option value="">Sélectionner</option>{exercisedFunctions.map(func => (<option key={func} value={func}>{func}</option>))}</select></div>
                        <div><label className="block mb-1">Statut</label><select name="status" value={formData.status} onChange={handleInputChange} className="w-full px-3 py-2 border rounded"><option value="">Sélectionner</option>{statusOptions.map(status => (<option key={status} value={status}>{status}</option>))}</select></div>
                        <div><label className="block mb-1">Situation</label><select name="situation" value={formData.situation} onChange={handleInputChange} className="w-full px-3 py-2 border rounded"><option value="">Sélectionner</option>{situationOptions.map(sit => (<option key={sit} value={sit}>{sit}</option>))}</select></div>
                    </div>
                  )}
                </div>
                {/* Section 2 */}
                <div className="mb-6 border-b pb-4">
                  <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleSection('section2')}>
                    <h3 className="text-lg font-semibold">Habilitations</h3>
                    {expandedSection === 'section2' ? <ChevronUp /> : <ChevronDown />}
                  </div>
                  {expandedSection === 'section2' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                      <div><h4 className="font-medium mb-2">Lignes d'habilitation</h4><div className="space-y-2 max-h-60 overflow-y-auto p-2 border rounded">{habilitationLines.map(line => (<div key={line} className="flex items-center"><input type="checkbox" id={`line-${line}`} checked={formData.habilitationLines?.includes(line)} onChange={(e) => handleCheckboxChange('habilitationLines', line, e.target.checked)} className="mr-2" /><label htmlFor={`line-${line}`}>{line}</label></div>))}</div></div>
                      <div><h4 className="font-medium mb-2">Sites d'habilitation</h4><div className="space-y-2 max-h-60 overflow-y-auto p-2 border rounded">{habilitationSites.map(site => (<div key={site} className="flex items-center"><input type="checkbox" id={`site-${site}`} checked={formData.habilitationSites?.includes(site)} onChange={(e) => handleCheckboxChange('habilitationSites', site, e.target.checked)} className="mr-2" /><label htmlFor={`site-${site}`}>{site}</label></div>))}</div></div>
                    </div>
                  )}
                </div>
                {/* Section 3 */}
                <div className="mb-6">
                  <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleSection('section3')}>
                    <h3 className="text-lg font-semibold">Engins moteurs</h3>
                    {expandedSection === 'section3' ? <ChevronUp /> : <ChevronDown />}
                  </div>
                  {expandedSection === 'section3' && (
                    <div className="mt-4">
                      <div className="flex space-x-4 mb-4">{motorTypes.map(type => (<button key={type} type="button" onClick={() => setSelectedMotorType(type)} className={`px-4 py-2 rounded ${selectedMotorType === type ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>{type}</button>))}</div>
                      {selectedMotorType && (<div><h4 className="font-medium mb-2">Sélectionner des {selectedMotorType}s</h4><div className="max-h-60 overflow-y-auto p-2 border rounded"><div className="grid grid-cols-1 md:grid-cols-2 gap-2">{motorEngines[selectedMotorType].map(engine => (<div key={engine} className="flex items-center"><input type="checkbox" id={`engine-${engine}`} checked={formData.motorEngines?.includes(engine)} onChange={(e) => handleCheckboxChange('motorEngines', engine, e.target.checked)} className="mr-2" /><label htmlFor={`engine-${engine}`}>{engine}</label></div>))}</div></div></div>)}
                    </div>
                  )}
                </div>
            </>
        );
      default:
        return <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{commonFields}</div>;
    }
  };

  const handleAction = (user, action) => {
    if (action === 'view') {
      openViewModal(user);
      return;
    }
    if (action === 'edit') {
      openEditModal(user);
      return;
    }
    if (action === 'delete') {
      openDeleteModal(user);
      return;
    }
  };

  return (
    <div className="flex w-full h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-grow flex flex-col overflow-hidden">
        <Navbar page={"Gestion des Utilisateurs"}/>
        <main className="p-6 flex-grow overflow-auto">
          <div className="mb-4 flex flex-wrap gap-4">
            <input
              type="text"
              placeholder="Filtrer par nom ou prénom"
              value={filterName}
              onChange={(e) => setFilterName(e.target.value)}
              className="px-4 py-2 border rounded w-64"
            />
            <input
              type="text"
              placeholder="Filtrer par matricule"
              value={filterEmployeeNumber}
              onChange={(e) => setFilterEmployeeNumber(e.target.value)}
              className="px-4 py-2 border rounded w-48"
            />
            <select
              value={filterProfil}
              onChange={(e) => setFilterProfil(e.target.value)}
              className="px-4 py-2 border rounded w-64"
            >
              <option value="">Tous les profils</option>
              {profils.map((profil) => (
                <option key={profil} value={profil}>{profil}</option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3">Photo</th>
                  <th className="px-6 py-3">Matricule</th>
                  <th className="px-6 py-3">Prénom</th>
                  <th className="px-6 py-3">Nom</th>
                  <th className="px-6 py-3">Profil</th>
                  <th className="px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {currentUsers.map((user) => (
                  <tr key={user.id}>
                    <td className="px-6 py-4"><img src={user.profilePhoto} className="w-10 h-10 rounded-full" /></td>
                    <td className="px-6 py-4">{user.employeeNumber}</td>
                    <td className="px-6 py-4">{user.firstName}</td>
                    <td className="px-6 py-4">{user.lastName}</td>
                    <td className="px-6 py-4">{user.profil}</td>
                    <td className="px-6 py-4 flex gap-3">
                      <button onClick={() => handleAction(user, 'view')} className="text-gray-600"><Eye size={18} /></button>
                      <button onClick={() => handleAction(user, 'edit')} className="text-blue-600"><Edit2 size={18} /></button>
                      <button onClick={() => handleAction(user, 'delete')} className="text-red-600"><Trash2 size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-center items-center mt-6 space-x-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Précédent
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 border rounded ${currentPage === page ? 'bg-blue-600 text-white' : 'bg-white'}`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Suivant
            </button>
          </div>

          {showViewModal && userToView && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-bold mb-6 text-center">Détails de l'utilisateur</h2>
                <div className="space-y-4">
                  <div className="flex justify-center mb-6">
                    <img src={userToView.profilePhoto} alt="Profile" className="w-32 h-32 rounded-full border-4 border-gray-200" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">

                    <div className="p-2 bg-gray-50 rounded"><strong>Prénom:</strong> {userToView.firstName}</div>
                    <div className="p-2 bg-gray-50 rounded"><strong>Nom:</strong> {userToView.lastName}</div>
                    <div className="p-2 bg-gray-50 rounded"><strong>Matricule:</strong> {userToView.employeeNumber}</div>
                    <div className="p-2 bg-gray-50 rounded"><strong>Email:</strong> {userToView.email}</div>
                    <div className="p-2 bg-gray-50 rounded"><strong>Profil:</strong> {userToView.profil}</div>

                    {userToView.function && <div className="p-2 bg-gray-50 rounded"><strong>Fonction:</strong> {userToView.function}</div>}
                    {userToView.establishment && <div className="p-2 bg-gray-50 rounded"><strong>Établissement:</strong> {userToView.establishment}</div>}
                    {userToView.center && <div className="p-2 bg-gray-50 rounded"><strong>Centre:</strong> {userToView.center}</div>}
                    {userToView.antenna && <div className="p-2 bg-gray-50 rounded"><strong>Antenne:</strong> {userToView.antenna}</div>}
                    {userToView.department && <div className="p-2 bg-gray-50 rounded"><strong>Département:</strong> {userToView.department}</div>}
                    {userToView.service && <div className="p-2 bg-gray-50 rounded"><strong>Service:</strong> {userToView.service}</div>}
                    {userToView.site && <div className="p-2 bg-gray-50 rounded"><strong>Site:</strong> {userToView.site}</div>}
                    {userToView.line && <div className="p-2 bg-gray-50 rounded"><strong>Ligne:</strong> {userToView.line}</div>}
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-6 mt-4 border-t">
                  <button
                    type="button"
                    onClick={closeViewModal}
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            </div>
          )}

          {showEditModal && userToEdit && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg p-8 w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-bold mb-6 text-center">Modifier l'utilisateur</h2>
                <form onSubmit={handleEditSubmit}>
                  {renderEditModalContent()}
                  <div className="flex justify-end gap-3 pt-6 mt-4 border-t">
                    <button type="button" onClick={closeEditModal} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
                      Annuler
                    </button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                      Enregistrer
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>

      {showDeleteModal && userToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full">
            <h2 className="text-lg font-semibold mb-4">Confirmer la suppression</h2>
            <p>
              Êtes-vous sûr de vouloir supprimer l'utilisateur{' '}
              <strong>{userToDelete.firstName} {userToDelete.lastName}</strong>?
            </p>
            <div className="mt-6 flex justify-end gap-4">
              <button onClick={closeDeleteModal} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
                Annuler
              </button>
              <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
