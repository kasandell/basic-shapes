export default interface Generation {
  public_id: string;
  prompt: string;
  output: JSON;
  dt_created: Date;
}