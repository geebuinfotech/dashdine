import React, { useState } from 'react';
import {
  ArrowLeft, Plus, Search, Download, Save, Eye, Edit,
  MoreVertical, Check, X, Clock, Filter, Activity,
  ChevronRight, ChevronDown, Info, Building2, Phone,
  Mail, MessageSquare, Calendar, Bell, User, UserCheck,
  ExternalLink, MapPin, PhoneCall, Paperclip, FileText,
  CheckCircle2, AlertCircle, AlertTriangle, Tag, Briefcase,
  Hotel, GraduationCap, Factory, Users, Upload, FileDown,
  MessageCircle, Smartphone, Shield, ShieldCheck, Send,
  TrendingUp, DollarSign, Receipt, FileSpreadsheet, Copy,
  Archive, Trash2, Bookmark, Home, BadgeDollarSign, Clock3
} from 'lucide-react';

interface B2BContactsScreenProps {
  onBack: () => void;
}

export function B2BContactsScreen({ onBack }: B2BContactsScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContact, setSelectedContact] = useState<any | null>(null);
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);
  const [showContactProfile, setShowContactProfile] = useState(false);
  const [showNewContactModal, setShowNewContactModal] = useState(false);
  const [showLogActivityModal, setShowLogActivityModal] = useState(false);
  const [profileTab, setProfileTab] = useState<'activity' | 'orders' | 'collections' | 'documents' | 'notes' | 'audit'>('activity');

  // Filters
  const [filters, setFilters] = useState({
    account: '',
    role: '',
    primaryType: '',
    status: '',
    channelPreference: '',
    followUpDue: '',
    consent: ''
  });

  // Mock data - KPIs
  const kpiData = [
    { label: 'Total Contacts', value: '247', trend: '+18', icon: Users, color: 'blue' },
    { label: 'Primary Billing Contacts', value: '87', trend: '+5', icon: BadgeDollarSign, color: 'purple' },
    { label: 'Primary Ordering Contacts', value: '92', trend: '+6', icon: Phone, color: 'green' },
    { label: 'Follow-ups Due Today', value: '24', trend: '+8', icon: Clock3, color: 'rose' },
    { label: 'Unreachable / Bounced', value: '12', trend: '-3', icon: AlertTriangle, color: 'orange' },
    { label: 'Opted-out Contacts', value: '8', trend: '+1', icon: ShieldCheck, color: 'red' }
  ];

  // Mock data - B2B Contacts
  const contacts = [
    {
      id: 'CNT-0001',
      name: 'Sarah Ahmed',
      company: 'Jumeirah Hotels Group',
      companyId: 'B2B-2026-0089',
      role: 'Accounts Payable',
      phone: '+971 50 123 4567',
      whatsapp: true,
      email: 'sarah.ahmed@jumeirah.com',
      primaryTags: ['Billing', 'PO Approver'],
      lastContact: '2 hours ago',
      lastContactChannel: 'WhatsApp',
      nextFollowUp: '2026-02-27',
      nextFollowUpTime: 'Tomorrow 10:00 AM',
      status: 'active',
      preferredChannel: 'WhatsApp',
      bestContactTime: '9:00 AM - 11:00 AM',
      consentStatus: 'Allowed',
      title: 'Senior Manager - Finance',
      location: 'Dubai Marina',
      responsiveness: 'High',
      daysToPayAvg: 12,
      escalationContact: 'Mohammed Hassan (CFO)',
      receivesStatements: true,
      receivesReminders: true,
      marketingOptIn: false
    },
    {
      id: 'CNT-0002',
      name: 'Mohammed Hassan',
      company: 'Emirates Corporate Office',
      companyId: 'B2B-2026-0078',
      role: 'Procurement',
      phone: '+971 55 234 5678',
      whatsapp: true,
      email: 'm.hassan@emirates.com',
      primaryTags: ['Ordering', 'PO Approver'],
      lastContact: '1 day ago',
      lastContactChannel: 'Call',
      nextFollowUp: '2026-02-28',
      nextFollowUpTime: 'Feb 28, 2:00 PM',
      status: 'active',
      preferredChannel: 'Call',
      bestContactTime: '2:00 PM - 4:00 PM',
      consentStatus: 'Allowed',
      title: 'Head of Procurement',
      location: 'Downtown Dubai',
      responsiveness: 'High',
      daysToPayAvg: 8,
      escalationContact: 'Fatima Ali (COO)',
      receivesStatements: false,
      receivesReminders: false,
      marketingOptIn: true
    },
    {
      id: 'CNT-0003',
      name: 'Layla Al Mansoori',
      company: 'Dubai International School',
      companyId: 'B2B-2026-0067',
      role: 'Operations',
      phone: '+971 56 345 6789',
      whatsapp: false,
      email: 'layla.m@dis.ae',
      primaryTags: ['Ordering'],
      lastContact: '3 days ago',
      lastContactChannel: 'Email',
      nextFollowUp: '2026-03-02',
      nextFollowUpTime: 'Mar 2, 11:00 AM',
      status: 'active',
      preferredChannel: 'Email',
      bestContactTime: '10:00 AM - 12:00 PM',
      consentStatus: 'Allowed',
      title: 'Catering Manager',
      location: 'Al Barsha',
      responsiveness: 'Medium',
      daysToPayAvg: 22,
      escalationContact: 'Ahmed Khalil (Principal)',
      receivesStatements: false,
      receivesReminders: true,
      marketingOptIn: true
    },
    {
      id: 'CNT-0004',
      name: 'Fatima Al Hashimi',
      company: 'Emirates Corporate Office',
      companyId: 'B2B-2026-0078',
      role: 'Accounts Payable',
      phone: '+971 50 456 7890',
      whatsapp: true,
      email: 'fatima.h@emirates.com',
      primaryTags: ['Billing'],
      lastContact: '5 hours ago',
      lastContactChannel: 'WhatsApp',
      nextFollowUp: '2026-02-26',
      nextFollowUpTime: 'Today 4:00 PM',
      status: 'active',
      preferredChannel: 'WhatsApp',
      bestContactTime: '3:00 PM - 5:00 PM',
      consentStatus: 'Allowed',
      title: 'Accounts Payable Specialist',
      location: 'Downtown Dubai',
      responsiveness: 'High',
      daysToPayAvg: 10,
      escalationContact: 'Mohammed Hassan (Head of Procurement)',
      receivesStatements: true,
      receivesReminders: true,
      marketingOptIn: false
    },
    {
      id: 'CNT-0005',
      name: 'Ahmed Khalil',
      company: 'Dubai International School',
      companyId: 'B2B-2026-0067',
      role: 'Owner',
      phone: '+971 50 567 8901',
      whatsapp: false,
      email: 'a.khalil@dis.ae',
      primaryTags: ['Billing', 'PO Approver'],
      lastContact: '1 week ago',
      lastContactChannel: 'Call',
      nextFollowUp: '',
      nextFollowUpTime: '',
      status: 'active',
      preferredChannel: 'Call',
      bestContactTime: 'Anytime',
      consentStatus: 'Allowed',
      title: 'Principal',
      location: 'Al Barsha',
      responsiveness: 'Low',
      daysToPayAvg: 25,
      escalationContact: 'N/A',
      receivesStatements: true,
      receivesReminders: false,
      marketingOptIn: false
    },
    {
      id: 'CNT-0006',
      name: 'Omar Al Suwaidi',
      company: 'Burj Events & Catering',
      companyId: 'B2B-2026-0045',
      role: 'Manager',
      phone: '+971 55 678 9012',
      whatsapp: true,
      email: 'omar.s@burjevents.ae',
      primaryTags: ['Ordering', 'Billing'],
      lastContact: '2 days ago',
      lastContactChannel: 'SMS',
      nextFollowUp: '2026-02-26',
      nextFollowUpTime: 'Today 5:30 PM',
      status: 'active',
      preferredChannel: 'SMS',
      bestContactTime: '5:00 PM - 7:00 PM',
      consentStatus: 'Allowed',
      title: 'Operations Manager',
      location: 'Business Bay',
      responsiveness: 'Medium',
      daysToPayAvg: 18,
      escalationContact: 'Khaled Ibrahim (Owner)',
      receivesStatements: true,
      receivesReminders: true,
      marketingOptIn: true
    },
    {
      id: 'CNT-0007',
      name: 'Aisha Mohammed',
      company: 'Emirates Corporate Office',
      companyId: 'B2B-2026-0078',
      role: 'Operations',
      phone: '+971 50 789 0123',
      whatsapp: true,
      email: 'aisha.m@emirates.com',
      primaryTags: ['Ordering'],
      lastContact: '4 hours ago',
      lastContactChannel: 'WhatsApp',
      nextFollowUp: '2026-03-01',
      nextFollowUpTime: 'Mar 1, 9:00 AM',
      status: 'active',
      preferredChannel: 'WhatsApp',
      bestContactTime: '9:00 AM - 10:00 AM',
      consentStatus: 'Allowed',
      title: 'Office Manager',
      location: 'Downtown Dubai',
      responsiveness: 'High',
      daysToPayAvg: 0,
      escalationContact: 'Mohammed Hassan (Head of Procurement)',
      receivesStatements: false,
      receivesReminders: false,
      marketingOptIn: true
    },
    {
      id: 'CNT-0008',
      name: 'Rashed Al Kaabi',
      company: 'Jumeirah Hotels Group',
      companyId: 'B2B-2026-0089',
      role: 'Procurement',
      phone: '+971 56 890 1234',
      whatsapp: false,
      email: 'rashed.k@jumeirah.com',
      primaryTags: ['Ordering'],
      lastContact: 'Unreachable',
      lastContactChannel: 'N/A',
      nextFollowUp: '2026-02-26',
      nextFollowUpTime: 'Today 3:00 PM',
      status: 'inactive',
      preferredChannel: 'Email',
      bestContactTime: 'Anytime',
      consentStatus: 'Allowed',
      title: 'Procurement Officer',
      location: 'Dubai Marina',
      responsiveness: 'Low',
      daysToPayAvg: 0,
      escalationContact: 'Sarah Ahmed (Senior Manager)',
      receivesStatements: false,
      receivesReminders: false,
      marketingOptIn: false
    },
    {
      id: 'CNT-0009',
      name: 'Mariam Abdulla',
      company: 'Dubai International School',
      companyId: 'B2B-2026-0067',
      role: 'Accounts Payable',
      phone: '+971 50 901 2345',
      whatsapp: true,
      email: 'mariam.a@dis.ae',
      primaryTags: ['Billing'],
      lastContact: '6 hours ago',
      lastContactChannel: 'WhatsApp',
      nextFollowUp: '2026-02-27',
      nextFollowUpTime: 'Tomorrow 2:00 PM',
      status: 'active',
      preferredChannel: 'WhatsApp',
      bestContactTime: '2:00 PM - 4:00 PM',
      consentStatus: 'Allowed',
      title: 'Finance Coordinator',
      location: 'Al Barsha',
      responsiveness: 'High',
      daysToPayAvg: 20,
      escalationContact: 'Ahmed Khalil (Principal)',
      receivesStatements: true,
      receivesReminders: true,
      marketingOptIn: false
    },
    {
      id: 'CNT-0010',
      name: 'Khalid Rahman',
      company: 'Jumeirah Hotels Group',
      companyId: 'B2B-2026-0089',
      role: 'Manager',
      phone: '+971 55 012 3456',
      whatsapp: true,
      email: 'khalid.r@jumeirah.com',
      primaryTags: ['Ordering', 'PO Approver'],
      lastContact: '1 day ago',
      lastContactChannel: 'Call',
      nextFollowUp: '',
      nextFollowUpTime: '',
      status: 'active',
      preferredChannel: 'Call',
      bestContactTime: '11:00 AM - 1:00 PM',
      consentStatus: 'Opted Out',
      title: 'F&B Manager',
      location: 'Downtown',
      responsiveness: 'Medium',
      daysToPayAvg: 0,
      escalationContact: 'Sarah Ahmed (Senior Manager)',
      receivesStatements: false,
      receivesReminders: false,
      marketingOptIn: false
    }
  ];

  // Mock activity timeline data
  const activityTimeline = [
    {
      id: 'ACT-001',
      timestamp: '2026-02-26 10:30 AM',
      channel: 'WhatsApp',
      type: 'message',
      content: 'Sent payment reminder for INV-2026-0342',
      outcome: 'Promised payment by tomorrow',
      owner: 'John Smith',
      attachments: []
    },
    {
      id: 'ACT-002',
      timestamp: '2026-02-25 2:15 PM',
      channel: 'Call',
      type: 'call',
      content: 'Follow-up on pending invoice',
      outcome: 'Will check with accounts and revert',
      owner: 'Sarah Lee',
      attachments: []
    },
    {
      id: 'ACT-003',
      timestamp: '2026-02-24 4:45 PM',
      channel: 'Email',
      type: 'email',
      content: 'Sent account statement for February',
      outcome: 'Email delivered',
      owner: 'System',
      attachments: ['statement-feb-2026.pdf']
    },
    {
      id: 'ACT-004',
      timestamp: '2026-02-23 11:00 AM',
      channel: 'WhatsApp',
      type: 'message',
      content: 'Inquiry about new catering package',
      outcome: 'Requested quotation',
      owner: 'John Smith',
      attachments: ['menu-proposal.pdf']
    },
    {
      id: 'ACT-005',
      timestamp: '2026-02-20 3:30 PM',
      channel: 'Call',
      type: 'call',
      content: 'Discussed contract renewal terms',
      outcome: 'Meeting scheduled for next week',
      owner: 'Sarah Lee',
      attachments: []
    }
  ];

  // Mock orders data
  const ordersData = [
    { id: 'PO-2026-0234', date: '2026-02-25', amount: 'AED 12,450', status: 'Delivered', invoice: 'INV-2026-0342' },
    { id: 'PO-2026-0221', date: '2026-02-18', amount: 'AED 8,900', status: 'Delivered', invoice: 'INV-2026-0329' },
    { id: 'PO-2026-0198', date: '2026-02-11', amount: 'AED 15,670', status: 'Delivered', invoice: 'INV-2026-0311' },
    { id: 'PO-2026-0176', date: '2026-02-04', amount: 'AED 11,230', status: 'Delivered', invoice: 'INV-2026-0298' }
  ];

  // Mock collections data
  const collectionsData = [
    {
      id: 'COL-001',
      invoice: 'INV-2026-0342',
      amount: 'AED 12,450',
      dueDate: '2026-03-05',
      status: 'Pending',
      promisedDate: '2026-02-27',
      reminders: 2,
      lastReminder: '2026-02-26'
    },
    {
      id: 'COL-002',
      invoice: 'INV-2026-0329',
      amount: 'AED 8,900',
      dueDate: '2026-02-28',
      status: 'Overdue',
      promisedDate: '2026-02-26',
      reminders: 3,
      lastReminder: '2026-02-25'
    }
  ];

  // Mock documents data
  const documentsData = [
    { id: 'DOC-001', name: 'Visiting Card', type: 'Image', uploadDate: '2025-12-15', size: '245 KB' },
    { id: 'DOC-002', name: 'PO Template - Jumeirah', type: 'PDF', uploadDate: '2025-11-22', size: '1.2 MB' },
    { id: 'DOC-003', name: 'Signed Contract 2026', type: 'PDF', uploadDate: '2026-01-05', size: '3.4 MB' },
    { id: 'DOC-004', name: 'Payment Authorization Form', type: 'PDF', uploadDate: '2025-12-10', size: '890 KB' }
  ];

  // Filter contacts
  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = 
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.phone.includes(searchQuery) ||
      contact.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesAccount = !filters.account || contact.company === filters.account;
    const matchesRole = !filters.role || contact.role === filters.role;
    const matchesPrimaryType = !filters.primaryType || 
      (filters.primaryType === 'Billing' && contact.primaryTags.includes('Billing')) ||
      (filters.primaryType === 'Ordering' && contact.primaryTags.includes('Ordering')) ||
      (filters.primaryType === 'Both' && contact.primaryTags.includes('Billing') && contact.primaryTags.includes('Ordering'));
    const matchesStatus = !filters.status || contact.status === filters.status;
    const matchesChannel = !filters.channelPreference || contact.preferredChannel === filters.channelPreference;
    const matchesConsent = !filters.consent || 
      (filters.consent === 'Allowed' && contact.consentStatus === 'Allowed') ||
      (filters.consent === 'Opted Out' && contact.consentStatus === 'Opted Out');

    return matchesSearch && matchesAccount && matchesRole && matchesPrimaryType && matchesStatus && matchesChannel && matchesConsent;
  });

  const handleContactClick = (contact: any) => {
    setSelectedContact(contact);
    setShowDetailDrawer(true);
  };

  const handleViewProfile = (contact: any) => {
    setSelectedContact(contact);
    setShowContactProfile(true);
    setShowDetailDrawer(false);
  };

  const getChannelIcon = (channel: string) => {
    switch (channel.toLowerCase()) {
      case 'whatsapp': return MessageSquare;
      case 'call': return PhoneCall;
      case 'email': return Mail;
      case 'sms': return Smartphone;
      default: return MessageCircle;
    }
  };

  const getChannelColor = (channel: string) => {
    switch (channel.toLowerCase()) {
      case 'whatsapp': return 'text-green-600 bg-green-50';
      case 'call': return 'text-blue-600 bg-blue-50';
      case 'email': return 'text-purple-600 bg-purple-50';
      case 'sms': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  // CONTACT PROFILE VIEW
  if (showContactProfile && selectedContact) {
    return (
      <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
        {/* Sticky Header */}
        <div className="min-h-[72px] border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 flex-shrink-0 bg-white max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
          <div className="flex items-center gap-4 max-2xl:flex-wrap">
            <button
              onClick={() => {
                setShowContactProfile(false);
                setSelectedContact(null);
                setProfileTab('activity');
              }}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h2 className="font-semibold text-gray-900">Contact Profile</h2>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-sm text-gray-600">{selectedContact.name}</span>
                <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded whitespace-nowrap">{selectedContact.role}</span>
                <button className="flex items-center gap-1 text-sm text-[#F43F5E] hover:underline">
                  <Building2 className="w-3.5 h-3.5" />
                  {selectedContact.company}
                </button>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button
              onClick={() => setShowLogActivityModal(true)}
              className="px-4 py-2 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Log Activity
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Header Cards */}
        <div className="p-4 sm:p-6 grid grid-cols-1 xl:grid-cols-12 gap-4 border-b border-gray-200 flex-shrink-0 bg-gray-50">
          {/* Identity */}
          <div className="xl:col-span-6 bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-full bg-[#F43F5E] text-white flex items-center justify-center flex-shrink-0">
                <User className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900">{selectedContact.name}</h3>
                <p className="text-sm text-gray-600">{selectedContact.title}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Building2 className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{selectedContact.company}</span>
                  {selectedContact.location && (
                    <>
                      <span className="text-gray-300">•</span>
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{selectedContact.location}</span>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-3">
                  {selectedContact.primaryTags.map((tag: string) => (
                    <span key={tag} className="px-2 py-1 bg-rose-100 text-rose-700 text-xs rounded whitespace-nowrap">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Communication */}
          <div className="xl:col-span-3 bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center gap-2 mb-3">
              <MessageCircle className="w-5 h-5 text-[#F43F5E]" />
              <h4 className="font-semibold text-gray-900">Communication</h4>
            </div>
            <div className="space-y-2">
              <div>
                <p className="text-xs text-gray-500">Preferred Channel</p>
                <div className="flex items-center gap-1.5 mt-1">
                  {React.createElement(getChannelIcon(selectedContact.preferredChannel), { className: 'w-4 h-4 text-gray-600' })}
                  <p className="text-sm text-gray-900">{selectedContact.preferredChannel}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500">Best Time</p>
                <p className="text-sm text-gray-900 mt-1">{selectedContact.bestContactTime}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Consent Status</p>
                <div className="flex items-center gap-1.5 mt-1">
                  {selectedContact.consentStatus === 'Allowed' ? (
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  ) : (
                    <ShieldCheck className="w-4 h-4 text-red-600" />
                  )}
                  <p className={`text-sm ${selectedContact.consentStatus === 'Allowed' ? 'text-green-700' : 'text-red-700'}`}>
                    {selectedContact.consentStatus}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Follow-up Snapshot */}
          <div className="xl:col-span-3 bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-5 h-5 text-[#F43F5E]" />
              <h4 className="font-semibold text-gray-900">Follow-up Snapshot</h4>
            </div>
            {selectedContact.nextFollowUpTime ? (
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-gray-500">Next Follow-up</p>
                  <p className="text-sm text-gray-900 mt-1">{selectedContact.nextFollowUpTime}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Owner</p>
                  <p className="text-sm text-gray-900 mt-1">John Smith</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Status</p>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded mt-1 whitespace-nowrap">
                    <CheckCircle2 className="w-3 h-3" />
                    On Track
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-20">
                <p className="text-sm text-gray-400">No follow-up scheduled</p>
              </div>
            )}
          </div>
        </div>

        {/* Tabs + Right Panel */}
        <div className="flex-1 overflow-hidden">
          <div className="h-full p-4 sm:p-6 grid grid-cols-1 xl:grid-cols-12 gap-4">
            {/* Tabs Content */}
            <div className="xl:col-span-9 bg-white rounded-lg border border-gray-200 flex flex-col overflow-hidden">
              {/* Tab Navigation */}
              <div className="border-b border-gray-200 flex items-center px-4 flex-shrink-0 overflow-x-auto">
                {[
                  { id: 'activity', label: 'Activity Timeline', icon: Activity },
                  { id: 'orders', label: 'Orders & Invoices', icon: Receipt },
                  { id: 'collections', label: 'Collections', icon: DollarSign },
                  { id: 'documents', label: 'Documents', icon: Paperclip },
                  { id: 'notes', label: 'Notes', icon: FileText },
                  { id: 'audit', label: 'Audit', icon: Shield }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setProfileTab(tab.id as any)}
                    className={`flex-shrink-0 whitespace-nowrap flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                      profileTab === tab.id
                        ? 'border-[#F43F5E] text-[#F43F5E]'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {React.createElement(tab.icon, { className: 'w-4 h-4' })}
                    <span className="text-sm">{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="flex-1 overflow-y-auto p-4">
                {/* Activity Timeline */}
                {profileTab === 'activity' && (
                  <div className="space-y-4">
                    {activityTimeline.map((activity, index) => (
                      <div key={activity.id} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getChannelColor(activity.channel)}`}>
                            {React.createElement(getChannelIcon(activity.channel), { className: 'w-5 h-5' })}
                          </div>
                          {index < activityTimeline.length - 1 && (
                            <div className="w-0.5 h-full bg-gray-200 my-1"></div>
                          )}
                        </div>
                        <div className="flex-1 pb-6 min-w-0">
                          <div className="flex items-start justify-between mb-1">
                            <div>
                              <span className="text-sm font-medium text-gray-900">{activity.channel}</span>
                              <span className="text-xs text-gray-500 ml-2">{activity.timestamp}</span>
                            </div>
                            <span className="text-xs text-gray-500">by {activity.owner}</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{activity.content}</p>
                          {activity.outcome && (
                            <div className="px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg">
                              <p className="text-xs text-amber-800">
                                <span className="font-medium">Outcome:</span> {activity.outcome}
                              </p>
                            </div>
                          )}
                          {activity.attachments.length > 0 && (
                            <div className="mt-2 flex items-center gap-2">
                              {activity.attachments.map(att => (
                                <div key={att} className="flex items-center gap-1.5 px-2 py-1.5 bg-gray-100 rounded text-xs text-gray-700">
                                  <Paperclip className="w-3 h-3" />
                                  {att}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Orders & Invoices */}
                {profileTab === 'orders' && (
                  <div className="space-y-3">
                    {ordersData.map(order => (
                      <div key={order.id} className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-gray-900">{order.id}</span>
                            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded whitespace-nowrap">{order.status}</span>
                          </div>
                          <span className="font-semibold text-gray-900">{order.amount}</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 max-sm:flex-wrap">
                          <span>{order.date}</span>
                          <span>•</span>
                          <span>Invoice: {order.invoice}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-3 max-2xl:flex-wrap">
                          <button className="text-sm text-[#F43F5E] hover:underline">View Details</button>
                          <button className="text-sm text-[#F43F5E] hover:underline">Download Invoice</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Collections */}
                {profileTab === 'collections' && (
                  <div className="space-y-3">
                    {collectionsData.map(item => (
                      <div key={item.id} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-gray-900">{item.invoice}</span>
                            <span className={`whitespace-nowrap px-2 py-0.5 text-xs rounded ${
                              item.status === 'Overdue' 
                                ? 'bg-red-100 text-red-700' 
                                : 'bg-amber-100 text-amber-700'
                            }`}>
                              {item.status}
                            </span>
                          </div>
                          <span className="font-semibold text-gray-900">{item.amount}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm mt-3">
                          <div>
                            <p className="text-gray-500">Due Date</p>
                            <p className="text-gray-900 mt-0.5">{item.dueDate}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Promised Date</p>
                            <p className="text-gray-900 mt-0.5">{item.promisedDate}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Reminders Sent</p>
                            <p className="text-gray-900 mt-0.5">{item.reminders}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Last Reminder</p>
                            <p className="text-gray-900 mt-0.5">{item.lastReminder}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100 max-2xl:flex-wrap">
                          <button className="text-sm text-[#F43F5E] hover:underline">Send Reminder</button>
                          <button className="text-sm text-[#F43F5E] hover:underline">Log Payment</button>
                          <button className="text-sm text-[#F43F5E] hover:underline">Update Promise</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Documents */}
                {profileTab === 'documents' && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-gray-900">Uploaded Documents</h4>
                      <button className="px-3 py-1.5 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors flex items-center gap-2 text-sm whitespace-nowrap">
                        <Upload className="w-4 h-4" />
                        Upload
                      </button>
                    </div>
                    <div className="space-y-2">
                      {documentsData.map(doc => (
                        <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors max-sm:flex-wrap gap-y-2">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded bg-blue-100 flex items-center justify-center">
                              <Paperclip className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                              <p className="text-xs text-gray-500">{doc.type} • {doc.size} • {doc.uploadDate}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 max-2xl:flex-wrap">
                            <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                              <Eye className="w-4 h-4 text-gray-600" />
                            </button>
                            <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                              <Download className="w-4 h-4 text-gray-600" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Notes */}
                {profileTab === 'notes' && (
                  <div>
                    <textarea
                      placeholder="Add notes about this contact..."
                      className="w-full h-32 px-4 py-3 border border-gray-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
                    />
                    <div className="mt-3">
                      <button className="px-4 py-2 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors text-sm whitespace-nowrap">
                        Save Note
                      </button>
                    </div>
                    <div className="mt-6 space-y-3">
                      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500">2026-02-20 3:45 PM • John Smith</span>
                        </div>
                        <p className="text-sm text-gray-700">Contact is very responsive to WhatsApp messages. Prefers morning calls between 9-11 AM.</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500">2026-02-15 11:20 AM • Sarah Lee</span>
                        </div>
                        <p className="text-sm text-gray-700">Main decision maker for all catering orders above AED 10,000. Requires formal quotation before approval.</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Audit */}
                {profileTab === 'audit' && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 border-l-4 border-green-500 bg-green-50">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900">Contact updated</p>
                        <p className="text-xs text-gray-600">Modified preferred channel to WhatsApp • 2026-02-25 10:30 AM • John Smith</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border-l-4 border-blue-500 bg-blue-50">
                      <Info className="w-5 h-5 text-blue-600" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900">Follow-up scheduled</p>
                        <p className="text-xs text-gray-600">Set next follow-up for 2026-02-27 • 2026-02-24 2:15 PM • Sarah Lee</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border-l-4 border-purple-500 bg-purple-50">
                      <User className="w-5 h-5 text-purple-600" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900">Contact created</p>
                        <p className="text-xs text-gray-600">New contact added to system • 2025-11-15 9:00 AM • System</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Action Panel */}
            <div className="xl:col-span-3 space-y-4">
              {/* Quick Actions */}
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Quick Actions</h4>
                <div className="space-y-2">
                  <button className="w-full px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 flex items-center gap-2 transition-colors">
                    <FileSpreadsheet className="w-4 h-4" />
                    Send Statement
                  </button>
                  <button className="w-full px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 flex items-center gap-2 transition-colors">
                    <Bell className="w-4 h-4" />
                    Send Payment Reminder
                  </button>
                  <button className="w-full px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 flex items-center gap-2 transition-colors">
                    <FileText className="w-4 h-4" />
                    Create Quotation
                  </button>
                  <button className="w-full px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 flex items-center gap-2 transition-colors">
                    <Building2 className="w-4 h-4" />
                    Open Company Profile
                  </button>
                </div>
              </div>

              {/* Message Templates */}
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Message Templates</h4>
                <div className="space-y-2">
                  <button className="w-full px-3 py-2 bg-rose-50 hover:bg-rose-100 rounded-lg text-sm text-rose-700 flex items-center gap-2 transition-colors">
                    <DollarSign className="w-4 h-4" />
                    Payment Reminder
                  </button>
                  <button className="w-full px-3 py-2 bg-rose-50 hover:bg-rose-100 rounded-lg text-sm text-rose-700 flex items-center gap-2 transition-colors">
                    <FileSpreadsheet className="w-4 h-4" />
                    Statement Share
                  </button>
                  <button className="w-full px-3 py-2 bg-rose-50 hover:bg-rose-100 rounded-lg text-sm text-rose-700 flex items-center gap-2 transition-colors">
                    <Receipt className="w-4 h-4" />
                    Quote Follow-up
                  </button>
                  <button className="w-full px-3 py-2 bg-rose-50 hover:bg-rose-100 rounded-lg text-sm text-rose-700 flex items-center gap-2 transition-colors">
                    <Calendar className="w-4 h-4" />
                    Meeting Request
                  </button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Contact Information</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-500">Phone</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-gray-900">{selectedContact.phone}</p>
                      {selectedContact.whatsapp && (
                        <span className="px-1.5 py-0.5 bg-green-100 text-green-700 text-xs rounded whitespace-nowrap">WhatsApp</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-500">Email</p>
                    <p className="text-gray-900 mt-1">{selectedContact.email}</p>
                  </div>
                  {selectedContact.escalationContact && (
                    <div>
                      <p className="text-gray-500">Escalation Contact</p>
                      <p className="text-gray-900 mt-1">{selectedContact.escalationContact}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Contact Scoring */}
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Contact Scoring</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">Responsiveness</span>
                      <span className={`font-medium ${
                        selectedContact.responsiveness === 'High' ? 'text-green-600' :
                        selectedContact.responsiveness === 'Medium' ? 'text-amber-600' :
                        'text-red-600'
                      }`}>{selectedContact.responsiveness}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${
                        selectedContact.responsiveness === 'High' ? 'bg-green-500 w-5/6' :
                        selectedContact.responsiveness === 'Medium' ? 'bg-amber-500 w-1/2' :
                        'bg-red-500 w-1/4'
                      }`}></div>
                    </div>
                  </div>
                  {selectedContact.daysToPayAvg > 0 && (
                    <div>
                      <p className="text-sm text-gray-600">Avg Days to Pay</p>
                      <p className="text-lg font-semibold text-gray-900 mt-1">{selectedContact.daysToPayAvg} days</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Preferences */}
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Preferences</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Receives Statements</span>
                    {selectedContact.receivesStatements ? (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    ) : (
                      <X className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Receives Reminders</span>
                    {selectedContact.receivesReminders ? (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    ) : (
                      <X className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Marketing Opt-in</span>
                    {selectedContact.marketingOptIn ? (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    ) : (
                      <X className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Log Activity Modal */}
        {showLogActivityModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
              <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 gap-x-4 gap-y-2">
                <h3 className="text-lg font-semibold text-gray-900 min-w-0">Log Activity</h3>
                <button
                  onClick={() => setShowLogActivityModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              <div className="p-4 sm:p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Channel</label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent">
                    <option>WhatsApp</option>
                    <option>Call</option>
                    <option>Email</option>
                    <option>SMS</option>
                    <option>In-person</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Activity Type</label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent">
                    <option>Follow-up call</option>
                    <option>Payment reminder</option>
                    <option>Quote discussion</option>
                    <option>Complaint resolution</option>
                    <option>General inquiry</option>
                    <option>Contract negotiation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    placeholder="Enter details about the conversation..."
                    className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Outcome</label>
                  <input
                    type="text"
                    placeholder="e.g., Promised payment by tomorrow"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Next Follow-up</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="date"
                      className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
                    />
                    <input
                      type="time"
                      className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 p-4 sm:p-6 border-t border-gray-200 max-2xl:flex-wrap">
                <button
                  onClick={() => setShowLogActivityModal(false)}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowLogActivityModal(false)}
                  className="px-4 py-2 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors whitespace-nowrap"
                >
                  Save Activity
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // CONTACTS LIST VIEW
  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar */}
      <div className="min-h-[72px] border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">B2B Contacts</h1>
        </div>

        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <div className="relative max-sm:w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search contacts, company, phone, email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-full sm:w-96 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowNewContactModal(true)}
            className="px-4 py-2 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Contact
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Upload className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Download className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bookmark className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6 space-y-6">
          {/* KPI Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4">
            {kpiData.map((kpi, index) => (
              <div key={index} className="bg-white rounded-lg border border-gray-200 p-4 hover:border-gray-300 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-10 h-10 rounded-lg bg-${kpi.color}-100 flex items-center justify-center`}>
                    {React.createElement(kpi.icon, { className: `w-5 h-5 text-${kpi.color}-600` })}
                  </div>
                  <span className="text-xs text-green-600 flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" />
                    {kpi.trend}
                  </span>
                </div>
                <p className="text-xl sm:text-2xl font-semibold text-gray-900">{kpi.value}</p>
                <p className="text-xs text-gray-500 mt-1">{kpi.label}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-600" />
                <span className="font-medium text-gray-900">Filters</span>
              </div>
              <button
                onClick={() => setFilters({
                  account: '',
                  role: '',
                  primaryType: '',
                  status: '',
                  channelPreference: '',
                  followUpDue: '',
                  consent: ''
                })}
                className="text-sm text-[#F43F5E] hover:underline"
              >
                Clear All
              </button>
            </div>
            <div className="grid grid-cols-7 gap-3">
              <select
                value={filters.account}
                onChange={(e) => setFilters({ ...filters, account: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
              >
                <option value="">All Accounts</option>
                <option>Jumeirah Hotels Group</option>
                <option>Emirates Corporate Office</option>
                <option>Dubai International School</option>
                <option>Burj Events & Catering</option>
              </select>

              <select
                value={filters.role}
                onChange={(e) => setFilters({ ...filters, role: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
              >
                <option value="">All Roles</option>
                <option>Procurement</option>
                <option>Accounts Payable</option>
                <option>Operations</option>
                <option>Manager</option>
                <option>Owner</option>
              </select>

              <select
                value={filters.primaryType}
                onChange={(e) => setFilters({ ...filters, primaryType: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
              >
                <option value="">All Types</option>
                <option>Billing</option>
                <option>Ordering</option>
                <option>Both</option>
              </select>

              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>

              <select
                value={filters.channelPreference}
                onChange={(e) => setFilters({ ...filters, channelPreference: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
              >
                <option value="">All Channels</option>
                <option>WhatsApp</option>
                <option>Call</option>
                <option>Email</option>
                <option>SMS</option>
              </select>

              <select
                value={filters.followUpDue}
                onChange={(e) => setFilters({ ...filters, followUpDue: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
              >
                <option value="">All Follow-ups</option>
                <option>Today</option>
                <option>This Week</option>
                <option>Overdue</option>
              </select>

              <select
                value={filters.consent}
                onChange={(e) => setFilters({ ...filters, consent: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
              >
                <option value="">All Consent</option>
                <option>Allowed</option>
                <option>Opted Out</option>
              </select>
            </div>
          </div>

          {/* Contacts Table */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Contact Name</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Phone / WhatsApp</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Primary Tags</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Last Contact</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Next Follow-up</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredContacts.map((contact) => (
                    <tr
                      key={contact.id}
                      onClick={() => handleContactClick(contact)}
                      className="hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-[#F43F5E] text-white flex items-center justify-center text-sm font-medium">
                            {contact.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{contact.name}</p>
                            <p className="text-xs text-gray-500">{contact.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <button className="text-sm text-[#F43F5E] hover:underline flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5" />
                          {contact.company}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded whitespace-nowrap">{contact.role}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm text-gray-900">{contact.phone}</span>
                          {contact.whatsapp && (
                            <span className="px-1.5 py-0.5 bg-green-100 text-green-700 text-xs rounded whitespace-nowrap">WA</span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-gray-600">{contact.email}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {contact.primaryTags.map(tag => (
                            <span key={tag} className="px-2 py-0.5 bg-rose-100 text-rose-700 text-xs rounded whitespace-nowrap">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className={`w-5 h-5 rounded flex items-center justify-center ${getChannelColor(contact.lastContactChannel)}`}>
                            {React.createElement(getChannelIcon(contact.lastContactChannel), { className: 'w-3 h-3' })}
                          </div>
                          <span className="text-xs text-gray-600">{contact.lastContact}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        {contact.nextFollowUpTime ? (
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-amber-600" />
                            <span className="text-xs text-gray-900">{contact.nextFollowUpTime}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">No follow-up</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`whitespace-nowrap px-2 py-1 text-xs rounded ${
                          contact.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {contact.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleViewProfile(contact);
                            }}
                            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                            title="View Profile"
                          >
                            <Eye className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            onClick={(e) => e.stopPropagation()}
                            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                            title="Log Call"
                          >
                            <PhoneCall className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            onClick={(e) => e.stopPropagation()}
                            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                            title="Send Message"
                          >
                            <MessageSquare className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            onClick={(e) => e.stopPropagation()}
                            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                            title="Set Follow-up"
                          >
                            <Clock className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Drawer */}
      {showDetailDrawer && selectedContact && (
        <div className="fixed inset-y-0 right-0 w-96 bg-white shadow-2xl border-l border-gray-200 flex flex-col z-40 max-w-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
            <h3 className="font-semibold text-gray-900 min-w-0">Contact Summary</h3>
            <button
              onClick={() => {
                setShowDetailDrawer(false);
                setSelectedContact(null);
              }}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Contact Header */}
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-full bg-[#F43F5E] text-white flex items-center justify-center text-lg font-medium flex-shrink-0">
                {selectedContact.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-900">{selectedContact.name}</h4>
                <p className="text-sm text-gray-600">{selectedContact.title}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <Building2 className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-sm text-gray-600">{selectedContact.company}</span>
                </div>
              </div>
            </div>

            {/* Primary Tags */}
            <div>
              <p className="text-xs text-gray-500 mb-2">Primary Tags</p>
              <div className="flex items-center gap-2 flex-wrap">
                {selectedContact.primaryTags.map((tag: string) => (
                  <span key={tag} className="px-2 py-1 bg-rose-100 text-rose-700 text-xs rounded whitespace-nowrap">{tag}</span>
                ))}
                <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded whitespace-nowrap">{selectedContact.role}</span>
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <p className="text-xs text-gray-500 mb-2">Contact Information</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-900">{selectedContact.phone}</span>
                  {selectedContact.whatsapp && (
                    <span className="px-1.5 py-0.5 bg-green-100 text-green-700 text-xs rounded whitespace-nowrap">WhatsApp</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-900 truncate">{selectedContact.email}</span>
                </div>
              </div>
            </div>

            {/* Communication Preferences */}
            <div>
              <p className="text-xs text-gray-500 mb-2">Communication Preferences</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Preferred Channel</span>
                  <span className="text-gray-900">{selectedContact.preferredChannel}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Best Time</span>
                  <span className="text-gray-900 text-xs">{selectedContact.bestContactTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Consent</span>
                  <span className={`${selectedContact.consentStatus === 'Allowed' ? 'text-green-700' : 'text-red-700'}`}>
                    {selectedContact.consentStatus}
                  </span>
                </div>
              </div>
            </div>

            {/* Last Contact */}
            <div>
              <p className="text-xs text-gray-500 mb-2">Last Contact</p>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded flex items-center justify-center ${getChannelColor(selectedContact.lastContactChannel)}`}>
                  {React.createElement(getChannelIcon(selectedContact.lastContactChannel), { className: 'w-4 h-4' })}
                </div>
                <div>
                  <p className="text-sm text-gray-900">{selectedContact.lastContactChannel}</p>
                  <p className="text-xs text-gray-500">{selectedContact.lastContact}</p>
                </div>
              </div>
            </div>

            {/* Next Follow-up */}
            {selectedContact.nextFollowUpTime && (
              <div>
                <p className="text-xs text-gray-500 mb-2">Next Follow-up</p>
                <div className="flex items-center gap-2 p-3 bg-amber-50 rounded-lg border border-amber-200">
                  <Clock className="w-4 h-4 text-amber-600" />
                  <div>
                    <p className="text-sm text-gray-900">{selectedContact.nextFollowUpTime}</p>
                    <p className="text-xs text-gray-600">Owner: John Smith</p>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div>
              <p className="text-xs text-gray-500 mb-2">Quick Actions</p>
              <div className="grid grid-cols-2 gap-2">
                <button className="px-3 py-2 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors flex items-center justify-center gap-2 text-sm whitespace-nowrap">
                  <PhoneCall className="w-4 h-4" />
                  Call
                </button>
                <button className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2 text-sm whitespace-nowrap">
                  <MessageSquare className="w-4 h-4" />
                  WhatsApp
                </button>
                <button className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 text-sm whitespace-nowrap">
                  <Mail className="w-4 h-4" />
                  Email
                </button>
                <button className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 text-sm whitespace-nowrap">
                  <Clock className="w-4 h-4" />
                  Follow-up
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-gray-200">
            <button
              onClick={() => handleViewProfile(selectedContact)}
              className="w-full px-4 py-2.5 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              View Full Profile
            </button>
          </div>
        </div>
      )}

      {/* New Contact Modal */}
      {showNewContactModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 gap-x-4 gap-y-2">
              <h3 className="text-lg font-semibold text-gray-900 min-w-0">New Contact</h3>
              <button
                onClick={() => setShowNewContactModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-6">
              {/* Core Fields */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Core Information</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company <span className="text-red-500">*</span>
                    </label>
                    <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent">
                      <option>Select a company...</option>
                      <option>Jumeirah Hotels Group</option>
                      <option>Emirates Corporate Office</option>
                      <option>Dubai International School</option>
                      <option>Burj Events & Catering</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contact Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Full name"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                    <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent">
                      <option>Procurement</option>
                      <option>Accounts Payable</option>
                      <option>Operations</option>
                      <option>Manager</option>
                      <option>Owner</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title / Designation</label>
                    <input
                      type="text"
                      placeholder="e.g., Senior Manager"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <div className="flex items-center gap-2 max-2xl:flex-wrap">
                      <input
                        type="text"
                        placeholder="+971 50 123 4567"
                        className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent max-sm:basis-full min-w-0"
                      />
                      <label className="flex items-center gap-2 text-sm text-gray-700">
                        <input type="checkbox" className="rounded" />
                        WhatsApp
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      placeholder="email@company.com"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address / Location</label>
                    <input
                      type="text"
                      placeholder="Optional"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Primary Flags */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Primary Flags</h4>
                <div className="space-y-3">
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 rounded text-[#F43F5E]" />
                    <span className="text-sm text-gray-700">Primary Billing Contact</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 rounded text-[#F43F5E]" />
                    <span className="text-sm text-gray-700">Primary Ordering Contact</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 rounded text-[#F43F5E]" />
                    <span className="text-sm text-gray-700">PO Approver</span>
                  </label>
                </div>
              </div>

              {/* Communication Preferences */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Communication Preferences</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Channel</label>
                    <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent">
                      <option>WhatsApp</option>
                      <option>Call</option>
                      <option>Email</option>
                      <option>SMS</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Best Contact Time</label>
                    <input
                      type="text"
                      placeholder="e.g., 9:00 AM - 11:00 AM"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Consent */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Consent</h4>
                <div className="space-y-3">
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 rounded text-[#F43F5E]" defaultChecked />
                    <span className="text-sm text-gray-700">Contact allowed about invoices and payments</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 rounded text-[#F43F5E]" />
                    <span className="text-sm text-gray-700">Marketing opt-in</span>
                  </label>
                </div>
              </div>

              {/* Collection Helpers */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Collection Helpers</h4>
                <div className="space-y-3">
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 rounded text-[#F43F5E]" />
                    <span className="text-sm text-gray-700">Receives statements?</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 rounded text-[#F43F5E]" />
                    <span className="text-sm text-gray-700">Receives payment reminders?</span>
                  </label>
                </div>
              </div>

              {/* Escalation Contact */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Escalation Contact (Optional)</label>
                <input
                  type="text"
                  placeholder="Manager or owner to escalate to"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
                />
              </div>
            </div>

            <div className="sticky bottom-0 bg-white flex items-center justify-end gap-3 p-4 sm:p-6 border-t border-gray-200 max-2xl:flex-wrap">
              <button
                onClick={() => setShowNewContactModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowNewContactModal(false)}
                className="px-4 py-2 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors whitespace-nowrap"
              >
                Create Contact
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
