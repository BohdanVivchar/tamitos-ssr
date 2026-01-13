export interface PusherEvent<EventData> {
  data: EventData;
  group_id: string;
  group_name: string;
  tx_hash: string;
}
