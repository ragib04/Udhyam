"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step2Schema, type Step2Data } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect, useCallback } from "react";
import { Loader2 } from "lucide-react";

interface Step2Props {
  onNext: (data: Step2Data) => void;
  onBack: () => void;
  formData: Partial<Step2Data>;
}

interface PostOffice {
  Name: string;
  Pincode: string;
  District: string;
  State: string;
}

export function FormStep2({ onNext, onBack, formData }: Step2Props) {
  const [isFetchingPincode, setIsFetchingPincode] = useState(false);

  const form = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: formData,
    mode: 'onTouched'
  });

  const pincode = useWatch({
    control: form.control,
    name: "pincode",
  });

  const fetchPincodeData = useCallback(async (pin: string) => {
    setIsFetchingPincode(true);
    form.clearErrors(["city", "state"]);
    form.setValue("city", "");
    form.setValue("state", "");
    try {
      const response = await fetch(`https://postp.in/api/get-post-office-by-pincode?pincode=${pin}`);
      if (!response.ok) {
        throw new Error("Failed to fetch pincode data");
      }
      const data: { PostOffice: PostOffice[] | null, Status: string } = await response.json();
      if (data.Status === "Success" && data.PostOffice && data.PostOffice.length > 0) {
        const { District, State } = data.PostOffice[0];
        form.setValue("city", District, { shouldValidate: true });
        form.setValue("state", State, { shouldValidate: true });
        form.clearErrors("pincode");
      } else {
         form.setError("pincode", { type: 'custom', message: "Invalid or unserviceable Pincode."});
      }
    } catch (error) {
      console.error("Pincode API error:", error);
      form.setError("pincode", { type: 'custom', message: "Could not verify Pincode."});
    } finally {
      setIsFetchingPincode(false);
    }
  }, [form]);

  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === "pincode" && value.pincode?.length === 6) {
        fetchPincodeData(value.pincode);
      }
    });
    return () => subscription.unsubscribe();
  }, [form, fetchPincodeData]);


  const onSubmit = (data: Step2Data) => {
    onNext(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="pt-6">
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Applicant Name</FormLabel>
                <FormControl><Input placeholder="Full Name as per PAN" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="mobile"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mobile Number</FormLabel>
                <FormControl><Input type="tel" placeholder="10-digit mobile number" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>Email Address</FormLabel>
                <FormControl><Input type="email" placeholder="you@example.com" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="socialCategory"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Social Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="obc">OBC</SelectItem>
                    <SelectItem value="sc">SC</SelectItem>
                    <SelectItem value="st">ST</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Gender</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex items-center space-x-4 pt-2"
                  >
                    <FormItem className="flex items-center space-x-2 space-y-0">
                      <FormControl><RadioGroupItem value="male" /></FormControl>
                      <FormLabel className="font-normal cursor-pointer">Male</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2 space-y-0">
                      <FormControl><RadioGroupItem value="female" /></FormControl>
                      <FormLabel className="font-normal cursor-pointer">Female</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2 space-y-0">
                      <FormControl><RadioGroupItem value="other" /></FormControl>
                      <FormLabel className="font-normal cursor-pointer">Other</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="businessName"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>Name of Enterprise / Business</FormLabel>
                <FormControl><Input placeholder="Your Business Name" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>Flat / Door / Block No.</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Enter your full address details here"
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="pincode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pincode</FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input type="tel" placeholder="6-digit pincode" {...field} maxLength={6} />
                  </FormControl>
                  {isFetchingPincode && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 animate-spin text-muted-foreground" />}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>City / District</FormLabel>
                <FormControl><Input placeholder="Auto-filled" {...field} readOnly className="bg-secondary" /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="state"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>State</FormLabel>
                <FormControl><Input placeholder="Auto-filled" {...field} readOnly className="bg-secondary" /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

        </CardContent>
        <CardFooter className="flex justify-between mt-6">
          <Button type="button" variant="outline" onClick={onBack}>
            Back
          </Button>
          <Button type="submit" disabled={form.formState.isSubmitting}>
             {form.formState.isSubmitting ? "Submitting..." : "Submit Application"}
          </Button>
        </CardFooter>
      </form>
    </Form>
  );
}
