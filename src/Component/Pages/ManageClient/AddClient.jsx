import React, { useState, useEffect } from 'react';
import Select from 'react-select';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DatePickerDemo as DatePicker } from '@/components/ui/datepicker';
import { Upload, Download, Edit, Trash2, Eye, Loader2, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const API_BASE_URL = 'http://localhost:5000/api/v1/client';

export default function AddClientPage() {
    const [clients, setClients] = useState([]);
    console.log("all Clients", clients);
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingClient, setEditingClient] = useState(null);
    
    const [filters, setFilters] = useState({ 
        search: '', 
        dateFrom: null, 
        dateTo: null 
    });
    
    const [newClient, setNewClient] = useState({
        name: '',
        client_id: '',
        email: '',
        phone: '',
        address: '',
        call_type: '',
        status: 'Active',
        schedule: '',
        company_name: '',
        industry_type: '',
        remarks: ''
    });

    // API Functions
    const fetchClients = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await fetch(`${API_BASE_URL}/all`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            if (!response.ok) {
                throw new Error(`Failed to fetch clients: ${response.status}`);
            }
            const data = await response.json();
            setClients(Array.isArray(data.data) ? data.data : []);
        } catch (error) {
            console.error('Error fetching clients:', error);
            setError('Failed to load clients. Please check your connection.');
            setClients([]);
        } finally {
            setLoading(false);
        }
    };

    const createClient = async (clientData) => {
        setLoading(true);
        setError('');
        try {
            const response = await fetch(`${API_BASE_URL}/create`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({
                    ...clientData,
                    remarks: clientData.remarks ? [clientData.remarks] : [],
                    schedule: new Date(clientData.schedule).toISOString()
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || `Failed to create client: ${response.status}`);
            }

            const newClientData = await response.json();
            await fetchClients(); // Refresh the list
            return newClientData;
        } catch (error) {
            console.error('Error creating client:', error);
            setError(error.message || 'Failed to create client');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const updateClient = async (id, clientData) => {
        setLoading(true);
        setError('');
        try {
            const response = await fetch(`${API_BASE_URL}/update/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({
                    ...clientData,
                    remarks: clientData.remarks ? [clientData.remarks] : [],
                    schedule: new Date(clientData.schedule).toISOString()
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || `Failed to update client: ${response.status}`);
            }

            await fetchClients(); // Refresh the list
        } catch (error) {
            console.error('Error updating client:', error);
            setError(error.message || 'Failed to update client');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const deleteClient = async (id) => {
        if (!window.confirm('Are you sure you want to delete this client?')) {
            return;
        }

        setLoading(true);
        setError('');
        try {
            const response = await fetch(`${API_BASE_URL}/delete/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || `Failed to delete client: ${response.status}`);
            }

            await fetchClients(); // Refresh the list
        } catch (error) {
            console.error('Error deleting client:', error);
            setError(error.message || 'Failed to delete client');
        } finally {
            setLoading(false);
        }
    };

    // Load clients on component mount
    useEffect(() => {
        fetchClients();
    }, []);

    // Event Handlers
    const handleAddClient = async () => {
        if (!newClient.name || !newClient.email || !newClient.phone) {
            setError('Please fill in all required fields (Name, Email, Phone)');
            return;
        }

        try {
            if (editingClient) {
                await updateClient(editingClient._id || editingClient.id, newClient);
            } else {
                // Generate client_id if not provided
                if (!newClient.client_id) {
                    const clientCount = clients.length + 1;
                    newClient.client_id = `CL${String(clientCount).padStart(3, '0')}`;
                }
                await createClient(newClient);
            }
            
            // Reset form and close dialog
            setNewClient({
                name: '',
                client_id: '',
                email: '',
                phone: '',
                address: '',
                call_type: '',
                status: 'Active',
                schedule: '',
                company_name: '',
                industry_type: '',
                remarks: ''
            });
            setEditingClient(null);
            setIsDialogOpen(false);
        } catch (error) {
            toast.error(error.message || 'Failed to create client');
            // Error is already handled in the API functions
        }
    };

    const handleEditClient = (client) => {
        setEditingClient(client);
        setNewClient({
            name: client.name || '',
            client_id: client.client_id || '',
            email: client.email || '',
            phone: client.phone || '',
            address: client.address || '',
            call_type: client.call_type || '',
            status: client.status || 'Active',
            schedule: client.schedule ? new Date(client.schedule).toISOString().slice(0, 16) : '',
            company_name: client.company_name || '',
            industry_type: client.industry_type || '',
            remarks: Array.isArray(client.remarks) ? client.remarks.join(', ') : (client.remarks || '')
        });
        setIsDialogOpen(true);
    };

    const handleBulkUpload = () => alert('Bulk upload feature coming soon');
    const handleExport = () => {
        const csvContent = "data:text/csv;charset=utf-8," + 
            "Client ID,Name,Email,Phone,Company,Industry,Status,Schedule\n" +
            clients.map(client => 
                `${client.client_id},${client.name},${client.email},${client.phone},${client.company_name},${client.industry_type},${client.status},${client.schedule}`
            ).join("\n");
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "clients.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    
    const handleResetFilters = () => {
        setFilters({ search: '', dateFrom: null, dateTo: null });
    };

    // Filter clients based on search and date filters
    const filteredClients = Array.isArray(clients) ? clients.filter(client => {
        const matchesSearch = !filters.search || 
            client.name?.toLowerCase().includes(filters.search.toLowerCase()) ||
            client.email?.toLowerCase().includes(filters.search.toLowerCase()) ||
            client.company_name?.toLowerCase().includes(filters.search.toLowerCase());
        
        const clientDate = new Date(client.schedule);
        const matchesDateFrom = !filters.dateFrom || clientDate >= filters.dateFrom;
        const matchesDateTo = !filters.dateTo || clientDate <= filters.dateTo;
        
        return matchesSearch && matchesDateFrom && matchesDateTo;
    }) : [];

    // Select options (updated to match backend schema)
    const industryOptions = [
        { value: 'Technology', label: 'Technology' },
        { value: 'Healthcare', label: 'Healthcare' },
        { value: 'Finance', label: 'Finance' },
        { value: 'Manufacturing', label: 'Manufacturing' },
        { value: 'Retail', label: 'Retail' },
        { value: 'Education', label: 'Education' },
        { value: 'Real Estate', label: 'Real Estate' }
    ];

    const callTypeOptions = [
        { value: 'Hot Call', label: 'Hot Call' },
        { value: 'Cold Call', label: 'Cold Call' },
        { value: 'Warm Call', label: 'Warm Call' }
    ];

    const statusOptions = [
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' }
    ];

    return (
        <div className="h-screen overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
            <Card className="h-full rounded-2xl shadow-xl border-t-4 border-blue-500 flex flex-col">
                <CardContent className="p-6 flex-1 overflow-auto">
                    {/* Error Alert */}
                    {error && (
                        <div className="mb-4 border-red-200 bg-red-50">
                            <div className="h-4 w-4 text-red-600" />
                            <div className="text-red-800">
                                {error}
                                <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    onClick={() => setError('')}
                                    className="ml-2 text-red-600 hover:text-red-700"
                                >
                                    Dismiss
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Header Section */}
                    <div className="flex justify-between items-center mb-8 sticky top-0 bg-gradient-to-br from-gray-50 to-gray-100 py-4 z-10">
                        <h1 className="text-2xl font-bold text-gray-800">
                            Client Management {loading && <Loader2 className="inline ml-2 h-5 w-5 animate-spin" />}
                        </h1>
                        <div className="flex gap-3">
                            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button 
                                        className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl shadow-md px-4 py-2 flex items-center gap-2 transition-all duration-300"
                                        onClick={() => {
                                            setEditingClient(null);
                                            setNewClient({
                                                name: '',
                                                client_id: '',
                                                email: '',
                                                phone: '',
                                                address: '',
                                                call_type: '',
                                                status: 'Active',
                                                schedule: '',
                                                company_name: '',
                                                industry_type: '',
                                                remarks: ''
                                            });
                                        }}
                                    >
                                        Add New Client
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl bg-gradient-to-br from-white to-gray-50 max-h-[90vh] overflow-y-auto">
                                    <DialogHeader className="border-b pb-4">
                                        <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                                            {editingClient ? 'Edit Client' : 'Add New Client'}
                                        </DialogTitle>
                                    </DialogHeader>
                                    <div className="grid grid-cols-2 gap-6 mt-6 px-2">
                                        <div className="space-y-3">
                                            <Label className="text-gray-700 font-medium">Client Name *</Label>
                                            <Input
                                                placeholder="Enter client name"
                                                value={newClient.name}
                                                onChange={e => setNewClient({ ...newClient, name: e.target.value })}
                                                className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Client ID</Label>
                                            <Input
                                                placeholder="Auto-generated if empty"
                                                value={newClient.client_id}
                                                onChange={e => setNewClient({ ...newClient, client_id: e.target.value })}
                                                className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Email *</Label>
                                            <Input
                                                type="email"
                                                placeholder="Enter email address"
                                                value={newClient.email}
                                                onChange={e => setNewClient({ ...newClient, email: e.target.value })}
                                                className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Phone Number *</Label>
                                            <Input
                                                placeholder="Enter phone number"
                                                value={newClient.phone}
                                                onChange={e => setNewClient({ ...newClient, phone: e.target.value })}
                                                className="rounded-lg"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Company Name</Label>
                                            <Input
                                                placeholder="Enter company name"
                                                value={newClient.company_name}
                                                onChange={e => setNewClient({ ...newClient, company_name: e.target.value })}
                                                className="rounded-lg"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Address</Label>
                                            <Input
                                                placeholder="Enter address"
                                                value={newClient.address}
                                                onChange={e => setNewClient({ ...newClient, address: e.target.value })}
                                                className="rounded-lg"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Industry Type</Label>
                                            <Select
                                                options={industryOptions}
                                                placeholder="Select industry"
                                                value={industryOptions.find(option => option.value === newClient.industry_type)}
                                                onChange={(option) => setNewClient({ ...newClient, industry_type: option?.value || '' })}
                                                className="rounded-lg"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Call Type</Label>
                                            <Select
                                                options={callTypeOptions}
                                                placeholder="Select call type"
                                                value={callTypeOptions.find(option => option.value === newClient.call_type)}
                                                onChange={(option) => setNewClient({ ...newClient, call_type: option?.value || '' })}
                                                className="rounded-lg"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Schedule Date & Time</Label>
                                            <Input
                                                type="datetime-local"
                                                value={newClient.schedule}
                                                onChange={e => setNewClient({ ...newClient, schedule: e.target.value })}
                                                className="rounded-lg"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Status</Label>
                                            <Select
                                                options={statusOptions}
                                                placeholder="Select status"
                                                value={statusOptions.find(option => option.value === newClient.status)}
                                                onChange={(option) => setNewClient({ ...newClient, status: option?.value || 'Active' })}
                                                className="rounded-lg"
                                            />
                                        </div>
                                        <div className="space-y-2 col-span-2">
                                            <Label>Remarks</Label>
                                            <Input
                                                placeholder="Enter remarks"
                                                value={newClient.remarks}
                                                onChange={e => setNewClient({ ...newClient, remarks: e.target.value })}
                                                className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                            />
                                        </div>
                                    </div>
                                    <DialogFooter className="mt-8 pt-4 border-t">
                                        <Button
                                            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-2.5 rounded-lg transform hover:scale-105 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
                                            onClick={handleAddClient}
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <>
                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                    {editingClient ? 'Updating...' : 'Creating...'}
                                                </>
                                            ) : (
                                                editingClient ? 'Update Client' : 'Save Client'
                                            )}
                                        </Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>

                            <Button 
                                onClick={handleBulkUpload} 
                                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-xl shadow-md px-4 py-2 flex items-center gap-2"
                                disabled={loading}
                            >
                                <Upload size={16} /> Bulk Upload
                            </Button>

                            <Button 
                                onClick={handleExport} 
                                className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white rounded-xl shadow-md px-4 py-2 flex items-center gap-2"
                                disabled={loading || clients.length === 0}
                            >
                                <Download size={16} /> Export
                            </Button>
                        </div>
                    </div>

                    {/* Filters Section */}
                    <div className="bg-white p-4 rounded-xl shadow-sm mb-6 flex flex-wrap items-center gap-4">
                        <Input
                            placeholder="Search clients..."
                            value={filters.search}
                            onChange={e => setFilters({ ...filters, search: e.target.value })}
                            className="max-w-xs rounded-lg"
                        />
                        <div className="flex items-center gap-2">
                            <DatePicker
                                selected={filters.dateFrom}
                                onSelect={date => setFilters({ ...filters, dateFrom: date })}
                                className="rounded-lg"
                            />
                            <span className="text-gray-500">to</span>
                            <DatePicker
                                selected={filters.dateTo}
                                onSelect={date => setFilters({ ...filters, dateTo: date })}
                                className="rounded-lg"
                            />
                        </div>
                        <Button
                            onClick={handleResetFilters}
                            variant="outline"
                            className="rounded-lg border-gray-300 hover:bg-gray-50"
                        >
                            Reset Filters
                        </Button>
                        <div className="ml-auto text-sm text-gray-600">
                            {filteredClients.length} of {clients.length} clients
                        </div>
                    </div>

                    {/* Table Section */}
                    <div className="bg-white rounded-xl shadow-sm overflow-hidden flex-1">
                        {loading && clients.length === 0 ? (
                            <div className="flex justify-center items-center h-64">
                                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                                <span className="ml-2 text-gray-600">Loading clients...</span>
                            </div>
                        ) : filteredClients.length === 0 ? (
                            <div className="flex justify-center items-center h-64 text-gray-500">
                                {clients.length === 0 ? 'No clients found. Add your first client!' : 'No clients match your search criteria.'}
                            </div>
                        ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-gray-50">
                                        <TableHead>Client ID</TableHead>
                                        <TableHead>Client Name</TableHead>
                                        <TableHead>Company</TableHead>
                                        <TableHead>Industry</TableHead>
                                        <TableHead>Call Type</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Schedule</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredClients.map(client => (
                                        <TableRow key={client._id || client.id} className="hover:bg-gray-50">
                                            <TableCell className="font-medium">{client.client_id}</TableCell>
                                            <TableCell>{client.name}</TableCell>
                                            <TableCell>{client.company_name || '-'}</TableCell>
                                            <TableCell>{client.industry_type || '-'}</TableCell>
                                            <TableCell>{client.call_type || '-'}</TableCell>
                                            <TableCell>
                                                <span className={`px-2 py-1 rounded-full text-xs ${client.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {client.status}
                                                </span>
                                            </TableCell>
                                            <TableCell>
                                                {client.schedule ? new Date(client.schedule).toLocaleString() : '-'}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <Button 
                                                        variant="ghost" 
                                                        size="sm" 
                                                        className="hover:bg-gray-100 rounded-lg"
                                                        onClick={() => {
                                                            // View client details (you can implement a view modal)
                                                            alert(`Client Details:\nName: ${client.name}\nEmail: ${client.email}\nPhone: ${client.phone}`);
                                                        }}
                                                    >
                                                        <Eye size={16} />
                                                    </Button>
                                                    <Button 
                                                        variant="ghost" 
                                                        size="sm" 
                                                        className="hover:bg-gray-100 rounded-lg"
                                                        onClick={() => handleEditClient(client)}
                                                        disabled={loading}
                                                    >
                                                        <Edit size={16} />
                                                    </Button>
                                                    <Button 
                                                        variant="ghost" 
                                                        size="sm" 
                                                        className="hover:bg-gray-100 rounded-lg text-red-600"
                                                        onClick={() => deleteClient(client._id || client.id)}
                                                        disabled={loading}
                                                    >
                                                        <Trash2 size={16} />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}