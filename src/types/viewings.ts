export interface ViewingItem {
  id: string;
  property_address: string;
  date_and_time_of_viewing: string;
  name_of_the_agent: string;
  status_of_the_viewing: 'Scheduled' | 'Completed' | 'Cancelled';
  notes: string;
}

export interface ViewingListProps {
  viewings: ViewingItem[];
}

export interface ViewingMockResponse {
  data: ViewingItem[];
  meta: {
    page: number;
    total: number;
  };
}
