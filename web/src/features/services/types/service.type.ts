export type ServicePricingModel =
  | "FIXED_PRICE"
  | "STARTING_FROM"
  | "HOURLY_RATE"
  | "PER_UNIT";

export interface IServiceAddOn {
  id: string;
  serviceId: string;
  name: string;
  price: number | string;
  createdAt: string;
  updatedAt: string;
}

export interface IServiceEnquiryQuestion {
  id: string;
  serviceId: string;
  question: string;
  isRequired: boolean;
  position: number;
  createdAt: string;
  updatedAt: string;
}

export interface IService {
  id: string;
  profileId: string;

  name: string;
  description: string | null;

  pricingModel: ServicePricingModel;
  rate: number | string;
  duration: string | null;

  isPublic: boolean;

  addOns: IServiceAddOn[];
  enquiryQuestions: IServiceEnquiryQuestion[];

  createdAt: string;
  updatedAt: string;
}

export interface IServiceAddOnInput {
  name: string;
  price: number;
}

export interface IServiceEnquiryQuestionInput {
  question: string;
  isRequired?: boolean;
  position?: number;
}

export interface IServiceInput {
  name: string;
  description?: string | null;
  pricingModel: ServicePricingModel;
  rate: number;
  duration?: string | null;
  isPublic?: boolean;
  addOns?: IServiceAddOnInput[];
  enquiryQuestions?: IServiceEnquiryQuestionInput[];
}

export type IUpdateServiceInput = Partial<IServiceInput>;

export interface IDeleteServiceResponse {
  message: string;
}
