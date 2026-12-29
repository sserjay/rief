"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { CreditCard, Palette, ShieldCheck, UserRound } from "lucide-react";
import ProfileSettings from "./sections/profile-settings";
import AppearanceSettings from "./sections/appearance-settings";
import AccountSettings from "./sections/account-settings";
import BillingSettings from "./sections/billing-settings";

export function SettingsContent() {
  return (
    <Tabs
      defaultValue="profile"
      orientation="vertical"
      className="grid w-full grid-cols-1 gap-4 xl:grid-cols-[360px_1fr]"
    >
      <TabsList className="w-full bg-transparent">
        <TabsTrigger value="profile" className="gap-2 py-3">
          <UserRound className="size-4" />
          Profile
        </TabsTrigger>

        <TabsTrigger value="account" className="gap-2 py-3">
          <ShieldCheck className="size-4" />
          Account
        </TabsTrigger>

        <TabsTrigger value="billing" className="gap-2 py-3">
          <CreditCard className="size-4" />
          Plan & Billing
        </TabsTrigger>

        <TabsTrigger value="appearance" className="gap-2 py-3">
          <Palette className="size-4" />
          Appearance
        </TabsTrigger>
      </TabsList>

      <div className="min-w-0">
        <TabsContent value="profile">
          <ProfileSettings />
        </TabsContent>

        <TabsContent value="account">
          <AccountSettings />
        </TabsContent>

        <TabsContent value="billing">
          <BillingSettings />
        </TabsContent>

        <TabsContent value="appearance">
          <AppearanceSettings />
        </TabsContent>
      </div>
    </Tabs>
  );
}
