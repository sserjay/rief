"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  CreditCard,
  Palette,
  ShieldCheck,
  Trash2,
  UserRound,
} from "lucide-react";
import ProfileSettings from "./sections/profile-settings";
import AppearanceSettings from "./sections/appearance-settings";
import AccountSettings from "./sections/account-settings";
import BillingSettings from "./sections/billing-settings";
import DangerZone from "./sections/danger-zone";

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

        <TabsTrigger
          value="danger"
          className="gap-2 py-3 text-destructive! hover:bg-destructive/10! hover:text-destructive! data-[state=active]:bg-destructive/10! data-[state=active]:text-destructive!"
        >
          <Trash2 className="size-4" />
          Danger Zone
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

        <TabsContent value="danger">
          <DangerZone />
        </TabsContent>
      </div>
    </Tabs>
  );
}
