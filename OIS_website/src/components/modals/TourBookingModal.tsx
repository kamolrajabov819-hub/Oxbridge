import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { X, Calendar, User, Mail, Phone, MapPin, Users, ChevronRight, ChevronLeft, Check } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

const bookingSchema = z.object({
  parentName: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Please enter a valid email').max(255),
  phone: z.string().trim().min(9, 'Please enter a valid phone number').max(20),
  campus: z.enum(['mirzo-ulugbek', 'yashnobod']),
  childName: z.string().trim().min(2, 'Child name is required').max(100),
  childAge: z.string().min(1, 'Please select an age'),
  preferredDate: z.string().min(1, 'Please select a preferred date'),
  preferredTime: z.string().min(1, 'Please select a preferred time'),
  interests: z.array(z.string()).optional(),
  message: z.string().max(500).optional(),
  consent: z.boolean().refine(val => val === true, 'You must agree to the privacy policy'),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface TourBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCampus?: 'mirzo-ulugbek' | 'yashnobod';
}

const steps = [
  { id: 1, title: 'Your Details', icon: User },
  { id: 2, title: 'Child Info', icon: Users },
  { id: 3, title: 'Schedule', icon: Calendar },
  { id: 4, title: 'Confirm', icon: Check },
];

const ageOptions = [
  { value: '2-3', label: '2-3 years (Nursery)' },
  { value: '4-5', label: '4-5 years (Pre-K/KG)' },
  { value: '6-10', label: '6-10 years (Primary)' },
  { value: '11-14', label: '11-14 years (Middle)' },
  { value: '15-18', label: '15-18 years (High School)' },
];

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'
];

const interestOptions = [
  'Academic Programs',
  'Sports & Athletics',
  'Arts & Music',
  'STEM Programs',
  'Language Programs',
  'After-School Activities',
];

export const TourBookingModal = ({ isOpen, onClose, defaultCampus }: TourBookingModalProps) => {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      campus: defaultCampus || 'mirzo-ulugbek',
      interests: [],
      consent: false,
    },
  });

  const watchedInterests = watch('interests') || [];

  const handleInterestToggle = (interest: string) => {
    const current = watchedInterests;
    const updated = current.includes(interest)
      ? current.filter(i => i !== interest)
      : [...current, interest];
    setValue('interests', updated);
  };

  const validateCurrentStep = async () => {
    const fieldsToValidate: (keyof BookingFormData)[][] = [
      ['parentName', 'email', 'phone'],
      ['childName', 'childAge', 'campus'],
      ['preferredDate', 'preferredTime'],
      ['consent'],
    ];
    
    const fields = fieldsToValidate[currentStep - 1];
    const result = await trigger(fields);
    return result;
  };

  const nextStep = async () => {
    const isValid = await validateCurrentStep();
    if (isValid && currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Tour booking submitted:', data);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleClose = () => {
    reset();
    setCurrentStep(1);
    setIsSuccess(false);
    onClose();
  };

  // Generate next 14 available dates (excluding weekends)
  const getAvailableDates = () => {
    const dates: { value: string; label: string }[] = [];
    const today = new Date();
    let daysAdded = 0;
    let currentDate = new Date(today);
    currentDate.setDate(currentDate.getDate() + 1); // Start from tomorrow

    while (daysAdded < 14) {
      const dayOfWeek = currentDate.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Skip weekends
        dates.push({
          value: currentDate.toISOString().split('T')[0],
          label: currentDate.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
          }),
        });
        daysAdded++;
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }
    return dates;
  };

  const availableDates = getAvailableDates();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-xl max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div>
                <h2 className="font-serif text-xl font-semibold text-foreground">
                  {isSuccess ? 'Tour Booked!' : 'Book a Campus Tour'}
                </h2>
                {!isSuccess && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Step {currentStep} of {steps.length}
                  </p>
                )}
              </div>
              <button
                onClick={handleClose}
                className="p-2 rounded-full hover:bg-muted transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Progress Bar */}
            {!isSuccess && (
              <div className="px-6 pt-4">
                <div className="flex items-center justify-between mb-2">
                  {steps.map((step, index) => (
                    <div key={step.id} className="flex items-center">
                      <div
                        className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                          currentStep >= step.id
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {currentStep > step.id ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          step.id
                        )}
                      </div>
                      {index < steps.length - 1 && (
                        <div
                          className={cn(
                            "w-8 md:w-12 h-0.5 mx-1",
                            currentStep > step.id ? "bg-primary" : "bg-muted"
                          )}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Form Content */}
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 overflow-y-auto max-h-[60vh]">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                      Your Tour is Confirmed!
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      We've sent a confirmation email with all the details. We look forward to meeting you!
                    </p>
                    <Button onClick={handleClose}>Close</Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-4"
                  >
                    {/* Step 1: Parent Details */}
                    {currentStep === 1 && (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="parentName">Your Name *</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                              id="parentName"
                              placeholder="John Smith"
                              className="pl-10"
                              {...register('parentName')}
                            />
                          </div>
                          {errors.parentName && (
                            <p className="text-sm text-destructive">{errors.parentName.message}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                              id="email"
                              type="email"
                              placeholder="john@example.com"
                              className="pl-10"
                              {...register('email')}
                            />
                          </div>
                          {errors.email && (
                            <p className="text-sm text-destructive">{errors.email.message}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number *</Label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="+998 90 123 4567"
                              className="pl-10"
                              {...register('phone')}
                            />
                          </div>
                          {errors.phone && (
                            <p className="text-sm text-destructive">{errors.phone.message}</p>
                          )}
                        </div>
                      </>
                    )}

                    {/* Step 2: Child Info */}
                    {currentStep === 2 && (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="childName">Child's Name *</Label>
                          <Input
                            id="childName"
                            placeholder="Enter child's first name"
                            {...register('childName')}
                          />
                          {errors.childName && (
                            <p className="text-sm text-destructive">{errors.childName.message}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label>Child's Age Group *</Label>
                          <RadioGroup
                            onValueChange={(value) => setValue('childAge', value)}
                            className="grid grid-cols-1 gap-2"
                          >
                            {ageOptions.map((option) => (
                              <div
                                key={option.value}
                                className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer"
                              >
                                <RadioGroupItem value={option.value} id={option.value} />
                                <Label htmlFor={option.value} className="cursor-pointer flex-1">
                                  {option.label}
                                </Label>
                              </div>
                            ))}
                          </RadioGroup>
                          {errors.childAge && (
                            <p className="text-sm text-destructive">{errors.childAge.message}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label>Preferred Campus *</Label>
                          <RadioGroup
                            defaultValue={defaultCampus || 'mirzo-ulugbek'}
                            onValueChange={(value) => setValue('campus', value as 'mirzo-ulugbek' | 'yashnobod')}
                            className="grid grid-cols-2 gap-3"
                          >
                            <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer">
                              <RadioGroupItem value="mirzo-ulugbek" id="mirzo" />
                              <Label htmlFor="mirzo" className="cursor-pointer">
                                <MapPin className="w-4 h-4 inline mr-1" />
                                Mirzo-Ulugbek
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer">
                              <RadioGroupItem value="yashnobod" id="yash" />
                              <Label htmlFor="yash" className="cursor-pointer">
                                <MapPin className="w-4 h-4 inline mr-1" />
                                Yashnobod
                              </Label>
                            </div>
                          </RadioGroup>
                        </div>
                      </>
                    )}

                    {/* Step 3: Schedule */}
                    {currentStep === 3 && (
                      <>
                        <div className="space-y-2">
                          <Label>Preferred Date *</Label>
                          <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                            {availableDates.map((date) => (
                              <button
                                key={date.value}
                                type="button"
                                onClick={() => setValue('preferredDate', date.value)}
                                className={cn(
                                  "p-2.5 text-sm rounded-lg border transition-colors text-left",
                                  watch('preferredDate') === date.value
                                    ? "border-primary bg-primary/10 text-primary"
                                    : "border-border hover:bg-muted"
                                )}
                              >
                                {date.label}
                              </button>
                            ))}
                          </div>
                          {errors.preferredDate && (
                            <p className="text-sm text-destructive">{errors.preferredDate.message}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label>Preferred Time *</Label>
                          <div className="grid grid-cols-3 gap-2">
                            {timeSlots.map((time) => (
                              <button
                                key={time}
                                type="button"
                                onClick={() => setValue('preferredTime', time)}
                                className={cn(
                                  "p-2.5 text-sm rounded-lg border transition-colors",
                                  watch('preferredTime') === time
                                    ? "border-primary bg-primary/10 text-primary"
                                    : "border-border hover:bg-muted"
                                )}
                              >
                                {time}
                              </button>
                            ))}
                          </div>
                          {errors.preferredTime && (
                            <p className="text-sm text-destructive">{errors.preferredTime.message}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label>Areas of Interest (Optional)</Label>
                          <div className="grid grid-cols-2 gap-2">
                            {interestOptions.map((interest) => (
                              <button
                                key={interest}
                                type="button"
                                onClick={() => handleInterestToggle(interest)}
                                className={cn(
                                  "p-2 text-xs rounded-lg border transition-colors text-left",
                                  watchedInterests.includes(interest)
                                    ? "border-primary bg-primary/10 text-primary"
                                    : "border-border hover:bg-muted text-muted-foreground"
                                )}
                              >
                                {interest}
                              </button>
                            ))}
                          </div>
                        </div>
                      </>
                    )}

                    {/* Step 4: Confirm */}
                    {currentStep === 4 && (
                      <>
                        <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                          <h4 className="font-medium text-foreground">Booking Summary</h4>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <span className="text-muted-foreground">Parent:</span>
                            <span className="text-foreground">{watch('parentName')}</span>
                            <span className="text-muted-foreground">Child:</span>
                            <span className="text-foreground">{watch('childName')} ({watch('childAge')})</span>
                            <span className="text-muted-foreground">Campus:</span>
                            <span className="text-foreground capitalize">{watch('campus')?.replace('-', ' ')}</span>
                            <span className="text-muted-foreground">Date:</span>
                            <span className="text-foreground">{watch('preferredDate')}</span>
                            <span className="text-muted-foreground">Time:</span>
                            <span className="text-foreground">{watch('preferredTime')}</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message">Additional Notes (Optional)</Label>
                          <Textarea
                            id="message"
                            placeholder="Any questions or special requirements?"
                            rows={3}
                            {...register('message')}
                          />
                        </div>

                        <div className="flex items-start space-x-3 pt-2">
                          <Checkbox
                            id="consent"
                            onCheckedChange={(checked) => setValue('consent', checked === true)}
                          />
                          <Label htmlFor="consent" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                            I agree to the privacy policy and consent to being contacted about my tour booking. *
                          </Label>
                        </div>
                        {errors.consent && (
                          <p className="text-sm text-destructive">{errors.consent.message}</p>
                        )}
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>

            {/* Footer Actions */}
            {!isSuccess && (
              <div className="flex items-center justify-between p-6 border-t border-border bg-muted/30">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className={cn(currentStep === 1 && "invisible")}
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>

                {currentStep < 4 ? (
                  <Button type="button" onClick={nextStep}>
                    Next
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    onClick={handleSubmit(onSubmit)}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Booking...' : 'Confirm Booking'}
                  </Button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
