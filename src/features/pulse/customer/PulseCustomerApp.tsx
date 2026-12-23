import { useState, useEffect } from 'react';
import {
  Star,
  ThumbsUp,
  ThumbsDown,
  Upload,
  X,
  Check,
  Phone,
  Mail,
  MapPin,
  Clock,
  Package,
  Users,
  ChevronRight,
  Camera,
  Gift,
  ArrowLeft
} from 'lucide-react';

// Channel types
type Channel = 'DINEIN_QR' | 'DELIVERY' | 'ONLINE';

// Session data interface
interface SessionData {
  channel: Channel;
  outletId?: string;
  outletName?: string;
  outletLogo?: string;
  tableId?: string;
  sessionId?: string;
  orderId?: string;
  orderTime?: string;
  deliveryPartner?: string;
  billClosed?: boolean;
  items?: Array<{
    id: string;
    name: string;
    quantity: number;
  }>;
  staffName?: string;
  staffId?: string;
}

// Feedback data interface
interface FeedbackData {
  rating: number;
  ratingType: 'stars' | 'nps';
  reasonTags: string[];
  comment: string;
  photoUrl?: string;
  serviceSpeed?: number;
  friendliness?: number;
  cleanliness?: number;
  foodTemperature?: number;
  itemFeedback: Array<{
    itemId: string;
    thumbs: 'up' | 'down';
    note?: string;
  }>;
  requestContact: boolean;
  contactPhone?: string;
  contactTime?: string;
  marketingConsent: boolean;
}

interface PulseCustomerAppProps {
  // URL params would be parsed and passed as props
  channelParam?: string;
  outletParam?: string;
  tableParam?: string;
  sessionParam?: string;
  orderIdParam?: string;
  tokenParam?: string;
  embedded?: boolean;
}

export default function PulseCustomerApp({
  channelParam = 'r',
  outletParam,
  tableParam,
  sessionParam,
  orderIdParam,
  embedded = false
}: PulseCustomerAppProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [sessionData, setSessionData] = useState<SessionData | null>(null);
  const [feedbackData, setFeedbackData] = useState<Partial<FeedbackData>>({
    ratingType: 'stars',
    rating: 0,
    reasonTags: [],
    comment: '',
    itemFeedback: [],
    requestContact: false,
    marketingConsent: false
  });
  const [uploadedPhoto, setUploadedPhoto] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  // Detect channel and load session data
  useEffect(() => {
    let channel: Channel = 'DINEIN_QR';
    
    if (channelParam === 'd') {
      channel = 'DELIVERY';
    } else if (channelParam === 'o' || embedded) {
      channel = 'ONLINE';
    }

    // Mock session data - in production, fetch from API
    const mockSession: SessionData = {
      channel,
      outletName: channel === 'DELIVERY' ? 'Saffron Kitchen' : 'DashDine Café',
      outletLogo: undefined,
      outletId: outletParam || 'outlet-1',
      tableId: tableParam,
      sessionId: sessionParam,
      orderId: orderIdParam || (channel !== 'DINEIN_QR' ? 'ORD-12345' : undefined),
      orderTime: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      deliveryPartner: channel === 'DELIVERY' ? 'Talabat' : undefined,
      billClosed: channel === 'DINEIN_QR' ? true : undefined,
      staffName: channel === 'DINEIN_QR' ? 'Ahmed' : undefined,
      staffId: channel === 'DINEIN_QR' ? 'staff-001' : undefined,
      items: [
        { id: 'item-1', name: 'Margherita Pizza', quantity: 1 },
        { id: 'item-2', name: 'Caesar Salad', quantity: 2 },
        { id: 'item-3', name: 'Fresh Orange Juice', quantity: 1 }
      ]
    };

    setSessionData(mockSession);
  }, [channelParam, outletParam, tableParam, sessionParam, orderIdParam, embedded]);

  // Handle photo upload
  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploading(true);
      setUploadedPhoto(file);
      // Simulate upload
      setTimeout(() => {
        setFeedbackData(prev => ({ ...prev, photoUrl: URL.createObjectURL(file) }));
        setUploading(false);
      }, 1000);
    }
  };

  // Handle rating change
  const handleRatingChange = (rating: number) => {
    setFeedbackData(prev => ({ ...prev, rating }));
  };

  // Handle reason tag toggle
  const toggleReasonTag = (tag: string) => {
    setFeedbackData(prev => ({
      ...prev,
      reasonTags: prev.reasonTags?.includes(tag)
        ? prev.reasonTags.filter(t => t !== tag)
        : [...(prev.reasonTags || []), tag]
    }));
  };

  // Handle item feedback
  const handleItemFeedback = (itemId: string, thumbs: 'up' | 'down') => {
    setFeedbackData(prev => {
      const existing = prev.itemFeedback?.find(f => f.itemId === itemId);
      if (existing) {
        return {
          ...prev,
          itemFeedback: prev.itemFeedback?.map(f =>
            f.itemId === itemId ? { ...f, thumbs } : f
          )
        };
      }
      return {
        ...prev,
        itemFeedback: [...(prev.itemFeedback || []), { itemId, thumbs }]
      };
    });
  };

  // Submit feedback
  const handleSubmit = () => {
    const finalData = {
      ...feedbackData,
      channel: sessionData?.channel,
      outletId: sessionData?.outletId,
      tableId: sessionData?.tableId,
      orderId: sessionData?.orderId,
      staffId: sessionData?.staffId,
      timestamp: new Date().toISOString(),
      device: 'mobile',
      language: 'en'
    };

    console.log('Feedback submitted:', finalData);
    // In production: POST to /api/pulse/feedback
    
    setCurrentStep(6); // Thank you screen
  };

  // Determine if should show staff screen
  const shouldShowStaffScreen = () => {
    return sessionData?.channel === 'DINEIN_QR' || sessionData?.staffName;
  };

  // Get reason chips based on rating and channel
  const getReasonChips = () => {
    const isLowRating = feedbackData.ratingType === 'stars' 
      ? (feedbackData.rating || 0) <= 2 
      : (feedbackData.rating || 0) <= 6;

    if (sessionData?.channel === 'DELIVERY') {
      return isLowRating
        ? ['Delivery delay', 'Food quality', 'Packaging damaged', 'Missing item', 'Temperature', 'Wrong order', 'Delivery partner', 'Pricing']
        : ['Quick delivery', 'Great packaging', 'Taste', 'Accuracy', 'Value', 'Temperature', 'Friendly rider'];
    }

    if (sessionData?.channel === 'ONLINE') {
      return isLowRating
        ? ['Website issue', 'Payment problem', 'Food quality', 'Waiting time', 'Pricing', 'Missing item', 'Wrong order']
        : ['Easy ordering', 'Taste', 'Speed', 'Value', 'Packaging', 'Accuracy'];
    }

    // Dine-in
    return isLowRating
      ? ['Food quality', 'Service', 'Waiting time', 'Cleanliness', 'Pricing', 'Ambience', 'Portion size']
      : ['Taste', 'Speed', 'Staff friendliness', 'Ambience', 'Value', 'Cleanliness', 'Presentation'];
  };

  if (!sessionData) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#FB7185] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const totalSteps = 4 + (shouldShowStaffScreen() ? 1 : 0);
  const isLowRating = feedbackData.ratingType === 'stars'
    ? (feedbackData.rating || 0) <= 2
    : (feedbackData.rating || 0) <= 6;

  return (
    <div className="min-h-dvh bg-white pb-8">
      {/* Container - Mobile First */}
      <div className="mx-auto max-w-[420px]">
        {/* Progress Indicator */}
        {currentStep < 6 && (
          <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 z-10">
            <div className="flex items-center justify-between mb-2">
              {currentStep > 1 && (
                <button
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
              )}
              <div className="flex-1 min-w-0" />
              <span className="text-xs text-gray-500">
                Step {currentStep} of {totalSteps}
              </span>
            </div>
            <div className="flex gap-1">
              {Array.from({ length: totalSteps }).map((_, idx) => (
                <div
                  key={idx}
                  className={`min-w-0 flex-1 h-1 rounded-full transition-colors ${
                    idx + 1 <= currentStep ? 'bg-[#FB7185]' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Screen 1: Welcome / Context */}
        {currentStep === 1 && (
          <div className="p-4 space-y-6">
            {/* Header */}
            <div className="text-center pt-6">
              {sessionData.outletLogo ? (
                <img
                  src={sessionData.outletLogo}
                  alt="Logo"
                  className="w-20 h-20 mx-auto mb-4 rounded-full"
                />
              ) : (
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#FB7185] to-[#F43F5E] flex items-center justify-center">
                  <span className="text-2xl text-white font-bold">
                    {sessionData.outletName?.charAt(0)}
                  </span>
                </div>
              )}
              <h1 className="text-2xl font-bold text-black mb-2">
                {sessionData.channel === 'DINEIN_QR' && (sessionData.billClosed ? 'Thanks for dining with us!' : 'Thanks for visiting!')}
                {sessionData.channel === 'DELIVERY' && 'Thanks for your order!'}
                {sessionData.channel === 'ONLINE' && 'Thanks for your order!'}
              </h1>
              <p className="text-gray-600">{sessionData.outletName}</p>
            </div>

            {/* Context Chips */}
            <div className="flex flex-wrap gap-2 justify-center">
              {sessionData.channel === 'DINEIN_QR' && (
                <>
                  <div className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {sessionData.tableId ? `Table ${sessionData.tableId}` : sessionData.outletName}
                  </div>
                  <div className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {sessionData.orderTime}
                  </div>
                </>
              )}
              {sessionData.channel === 'DELIVERY' && (
                <>
                  <div className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-1">
                    <Package className="w-3 h-3" />
                    {sessionData.orderId}
                  </div>
                  {sessionData.deliveryPartner && (
                    <div className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm">
                      via {sessionData.deliveryPartner}
                    </div>
                  )}
                  <div className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {sessionData.orderTime}
                  </div>
                </>
              )}
              {sessionData.channel === 'ONLINE' && (
                <div className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-1">
                  <Package className="w-3 h-3" />
                  {sessionData.orderId}
                </div>
              )}
            </div>

            {/* Rating Question */}
            <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
              <h2 className="text-xl font-semibold text-black text-center">
                How was your experience today?
              </h2>

              {/* Rating Type Toggle */}
              <div className="flex justify-center gap-2 mb-4">
                <button
                  onClick={() => setFeedbackData(prev => ({ ...prev, ratingType: 'stars', rating: 0 }))}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    feedbackData.ratingType === 'stars'
                      ? 'bg-[#FB7185] text-white'
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
                >
                  Star Rating
                </button>
                <button
                  onClick={() => setFeedbackData(prev => ({ ...prev, ratingType: 'nps', rating: 0 }))}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    feedbackData.ratingType === 'nps'
                      ? 'bg-[#FB7185] text-white'
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
                >
                  NPS (0-10)
                </button>
              </div>

              {/* Star Rating */}
              {feedbackData.ratingType === 'stars' && (
                <div className="flex justify-center gap-2 overflow-x-auto">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => handleRatingChange(star)}
                      className="transition-transform hover:scale-110 flex-shrink-0 whitespace-nowrap"
                    >
                      <Star
                        className={`w-12 h-12 ${
                          (feedbackData.rating || 0) >= star
                            ? 'fill-[#FB7185] text-[#FB7185]'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* NPS Rating */}
              {feedbackData.ratingType === 'nps' && (
                <div className="flex flex-wrap gap-2 justify-center">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <button
                      key={num}
                      onClick={() => handleRatingChange(num)}
                      className={`w-12 h-12 rounded-full font-semibold transition-all ${
                        feedbackData.rating === num
                          ? 'bg-[#FB7185] text-white scale-110'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              )}

              {feedbackData.ratingType === 'nps' && (
                <div className="flex justify-between text-xs text-gray-500 px-2">
                  <span>Not likely</span>
                  <span>Very likely</span>
                </div>
              )}
            </div>

            {/* Next Button */}
            <button
              onClick={() => setCurrentStep(2)}
              disabled={(feedbackData.rating || 0) === 0}
              className="w-full h-12 bg-[#FB7185] text-white rounded-xl font-medium hover:bg-[#F43F5E] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Screen 2: What went well / wrong */}
        {currentStep === 2 && (
          <div className="p-4 space-y-6">
            <div className="pt-6">
              <h2 className="text-2xl font-bold text-black mb-2">
                {isLowRating ? 'What should we improve?' : 'What did you love?'}
              </h2>
              <p className="text-gray-600">
                {isLowRating ? 'Help us serve you better' : 'Tell us what made you happy'}
              </p>
            </div>

            {/* Reason Chips */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                {isLowRating ? 'Select issues (multiple)' : 'Select highlights (multiple)'}
              </label>
              <div className="flex flex-wrap gap-2">
                {getReasonChips().map((chip) => (
                  <button
                    key={chip}
                    onClick={() => toggleReasonTag(chip)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      feedbackData.reasonTags?.includes(chip)
                        ? 'bg-[#FB7185] text-white border-2 border-[#FB7185]'
                        : 'bg-gray-100 text-gray-700 border-2 border-transparent hover:border-gray-300'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Comment Box */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Tell us more {!isLowRating && '(optional)'}
              </label>
              <textarea
                value={feedbackData.comment || ''}
                onChange={(e) => setFeedbackData(prev => ({ ...prev, comment: e.target.value }))}
                placeholder={isLowRating ? 'Please describe what happened...' : 'Share your experience...'}
                className="w-full h-32 px-4 py-3 bg-gray-100 border border-gray-200 rounded-2xl text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FB7185] resize-none"
              />
            </div>

            {/* Photo Upload (for low ratings) */}
            {isLowRating && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Add photo (optional)
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                    id="photo-upload"
                  />
                  <label
                    htmlFor="photo-upload"
                    className="flex items-center justify-center gap-2 w-full h-24 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer hover:border-[#FB7185] transition-colors bg-gray-50"
                  >
                    {uploading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-[#FB7185] border-t-transparent rounded-full animate-spin" />
                        <span className="text-sm text-gray-600">Uploading...</span>
                      </div>
                    ) : feedbackData.photoUrl ? (
                      <div className="relative">
                        <img
                          src={feedbackData.photoUrl}
                          alt="Uploaded"
                          className="h-20 rounded-lg object-cover"
                        />
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            setFeedbackData(prev => ({ ...prev, photoUrl: undefined }));
                            setUploadedPhoto(null);
                          }}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Camera className="w-6 h-6 text-gray-400" />
                        <span className="text-sm text-gray-600">Take or upload photo</span>
                      </>
                    )}
                  </label>
                </div>
              </div>
            )}

            {/* Continue Button */}
            <button
              onClick={() => setCurrentStep(shouldShowStaffScreen() ? 3 : 4)}
              className="w-full h-12 bg-[#FB7185] text-white rounded-xl font-medium hover:bg-[#F43F5E] transition-colors flex items-center justify-center gap-2"
            >
              Continue
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Screen 3: Staff / Service (conditional) */}
        {currentStep === 3 && shouldShowStaffScreen() && (
          <div className="p-4 space-y-6">
            <div className="pt-6">
              <h2 className="text-2xl font-bold text-black mb-2">Rate our service</h2>
              <p className="text-gray-600">Help us improve our team performance</p>
            </div>

            {/* Staff Card */}
            {sessionData.staffName && (
              <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-[#FB7185] rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-medium text-black">Served by {sessionData.staffName}</p>
                  <p className="text-sm text-gray-600">Your waiter today</p>
                </div>
              </div>
            )}

            {/* Service Metrics */}
            <div className="space-y-4">
              {/* Service Speed */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Service Speed</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setFeedbackData(prev => ({ ...prev, serviceSpeed: rating }))}
                      className="flex-1 h-10 rounded-lg transition-colors min-w-0"
                      style={{
                        backgroundColor:
                          (feedbackData.serviceSpeed || 0) >= rating ? '#FB7185' : '#F3F4F6',
                        color: (feedbackData.serviceSpeed || 0) >= rating ? 'white' : '#6B7280'
                      }}
                    >
                      {rating}
                    </button>
                  ))}
                </div>
              </div>

              {/* Friendliness */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Friendliness</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setFeedbackData(prev => ({ ...prev, friendliness: rating }))}
                      className="flex-1 h-10 rounded-lg transition-colors min-w-0"
                      style={{
                        backgroundColor:
                          (feedbackData.friendliness || 0) >= rating ? '#FB7185' : '#F3F4F6',
                        color: (feedbackData.friendliness || 0) >= rating ? 'white' : '#6B7280'
                      }}
                    >
                      {rating}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cleanliness */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Cleanliness</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setFeedbackData(prev => ({ ...prev, cleanliness: rating }))}
                      className="flex-1 h-10 rounded-lg transition-colors min-w-0"
                      style={{
                        backgroundColor:
                          (feedbackData.cleanliness || 0) >= rating ? '#FB7185' : '#F3F4F6',
                        color: (feedbackData.cleanliness || 0) >= rating ? 'white' : '#6B7280'
                      }}
                    >
                      {rating}
                    </button>
                  ))}
                </div>
              </div>

              {/* Food Temperature */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Food Temperature</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setFeedbackData(prev => ({ ...prev, foodTemperature: rating }))}
                      className="flex-1 h-10 rounded-lg transition-colors min-w-0"
                      style={{
                        backgroundColor:
                          (feedbackData.foodTemperature || 0) >= rating ? '#FB7185' : '#F3F4F6',
                        color: (feedbackData.foodTemperature || 0) >= rating ? 'white' : '#6B7280'
                      }}
                    >
                      {rating}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Next Button */}
            <button
              onClick={() => setCurrentStep(4)}
              className="w-full h-12 bg-[#FB7185] text-white rounded-xl font-medium hover:bg-[#F43F5E] transition-colors flex items-center justify-center gap-2"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Screen 4: Item Feedback */}
        {currentStep === 4 && (
          <div className="p-4 space-y-6">
            <div className="pt-6">
              <h2 className="text-2xl font-bold text-black mb-2">Any item feedback?</h2>
              <p className="text-gray-600">Optional - rate individual items</p>
            </div>

            {/* Item Cards */}
            <div className="space-y-3">
              {sessionData.items?.slice(0, 6).map((item) => {
                const itemFeedback = feedbackData.itemFeedback?.find(f => f.itemId === item.id);
                return (
                  <div key={item.id} className="bg-gray-50 rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-medium text-black">{item.name}</p>
                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleItemFeedback(item.id, 'up')}
                          className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                            itemFeedback?.thumbs === 'up'
                              ? 'bg-[#FB7185] text-white'
                              : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                          }`}
                        >
                          <ThumbsUp className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleItemFeedback(item.id, 'down')}
                          className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                            itemFeedback?.thumbs === 'down'
                              ? 'bg-red-500 text-white'
                              : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                          }`}
                        >
                          <ThumbsDown className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                    {itemFeedback && (
                      <input
                        type="text"
                        placeholder="Quick note (e.g., too spicy, perfect)"
                        value={itemFeedback.note || ''}
                        onChange={(e) => {
                          setFeedbackData(prev => ({
                            ...prev,
                            itemFeedback: prev.itemFeedback?.map(f =>
                              f.itemId === item.id ? { ...f, note: e.target.value } : f
                            )
                          }));
                        }}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FB7185]"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Next Button */}
            <button
              onClick={() => setCurrentStep(5)}
              className="w-full h-12 bg-[#FB7185] text-white rounded-xl font-medium hover:bg-[#F43F5E] transition-colors flex items-center justify-center gap-2"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Screen 5: Contact + Consent */}
        {currentStep === 5 && (
          <div className="p-4 space-y-6">
            <div className="pt-6">
              <h2 className="text-2xl font-bold text-black mb-2">Stay in touch</h2>
              <p className="text-gray-600">
                {isLowRating ? 'We\'d like to make things right' : 'Keep up with our offers'}
              </p>
            </div>

            {/* Request Contact Toggle */}
            {isLowRating && (
              <div className="bg-gray-50 rounded-2xl p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-black">Please contact me</p>
                    <p className="text-sm text-gray-600">We'll reach out to resolve this</p>
                  </div>
                  <button
                    onClick={() =>
                      setFeedbackData(prev => ({ ...prev, requestContact: !prev.requestContact }))
                    }
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      feedbackData.requestContact ? 'bg-[#FB7185]' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                        feedbackData.requestContact ? 'translate-x-6' : ''
                      }`}
                    />
                  </button>
                </div>

                {feedbackData.requestContact && (
                  <>
                    <input
                      type="tel"
                      placeholder="Phone / WhatsApp"
                      value={feedbackData.contactPhone || ''}
                      onChange={(e) =>
                        setFeedbackData(prev => ({ ...prev, contactPhone: e.target.value }))
                      }
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FB7185]"
                    />

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Best time to contact</label>
                      <div className="flex flex-wrap gap-2">
                        {['Morning', 'Afternoon', 'Evening', 'Anytime'].map((time) => (
                          <button
                            key={time}
                            onClick={() => setFeedbackData(prev => ({ ...prev, contactTime: time }))}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                              feedbackData.contactTime === time
                                ? 'bg-[#FB7185] text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Marketing Consent */}
            <div className="bg-gray-50 rounded-2xl p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={feedbackData.marketingConsent}
                  onChange={(e) =>
                    setFeedbackData(prev => ({ ...prev, marketingConsent: e.target.checked }))
                  }
                  className="mt-1 w-5 h-5 rounded border-gray-300 text-[#FB7185] focus:ring-[#FB7185]"
                />
                <div>
                  <p className="font-medium text-black">Send me offers & updates</p>
                  <p className="text-sm text-gray-600">
                    Get exclusive deals and news (you can unsubscribe anytime)
                  </p>
                </div>
              </label>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full h-12 bg-[#FB7185] text-white rounded-xl font-medium hover:bg-[#F43F5E] transition-colors flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              Submit Feedback
            </button>
          </div>
        )}

        {/* Screen 6: Thank You + Voucher */}
        {currentStep === 6 && (
          <div className="p-4 space-y-6">
            <div className="pt-12 pb-6 text-center">
              {/* Success Icon */}
              <div className="w-20 h-20 bg-[#FB7185] rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-white" />
              </div>

              <h2 className="text-2xl font-bold text-black mb-2">Thank you!</h2>
              <p className="text-gray-600 mb-6">Your feedback helps us improve</p>

              {/* Follow-up Message */}
              {isLowRating && feedbackData.requestContact && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6">
                  <p className="text-sm text-amber-900">
                    A manager will contact you within 24 hours to address your concerns.
                  </p>
                </div>
              )}

              {/* Voucher Card (conditional) */}
              {isLowRating && feedbackData.requestContact && (
                <div className="bg-gradient-to-br from-[#FB7185] to-[#F43F5E] rounded-2xl p-6 text-white mb-6">
                  <div className="flex items-center justify-center mb-3">
                    <Gift className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">Sorry for the inconvenience!</h3>
                  <p className="text-white/90 text-sm mb-4">
                    Here's a complimentary voucher for your next visit
                  </p>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-3">
                    <p className="text-2xl font-bold tracking-wider">SORRY20</p>
                  </div>
                  <p className="text-xs text-white/80">20% off on your next order • Valid till Dec 31</p>
                  <button className="mt-4 w-full bg-white text-[#FB7185] py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                    Add to Wallet
                  </button>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              {sessionData.channel === 'DINEIN_QR' && (
                <button className="w-full h-12 bg-[#FB7185] text-white rounded-xl font-medium hover:bg-[#F43F5E] transition-colors">
                  Back to Menu
                </button>
              )}
              {sessionData.channel === 'DELIVERY' && (
                <button className="w-full h-12 bg-[#FB7185] text-white rounded-xl font-medium hover:bg-[#F43F5E] transition-colors">
                  Track Order
                </button>
              )}
              {sessionData.channel === 'ONLINE' && (
                <button className="w-full h-12 bg-[#FB7185] text-white rounded-xl font-medium hover:bg-[#F43F5E] transition-colors">
                  Reorder Favorites
                </button>
              )}
              <button
                onClick={() => {
                  // Reset and close
                  setCurrentStep(1);
                  setFeedbackData({
                    ratingType: 'stars',
                    rating: 0,
                    reasonTags: [],
                    comment: '',
                    itemFeedback: [],
                    requestContact: false,
                    marketingConsent: false
                  });
                }}
                className="w-full h-12 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>

            {/* Footer */}
            <div className="text-center pt-6">
              <p className="text-xs text-gray-500">
                Powered by <span className="text-[#FB7185] font-medium">DashDine Pulse</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
