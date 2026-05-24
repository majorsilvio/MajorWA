export default function paginationModel(data) {
  return {
    total: 0,
    current: 0,
    totalItems: data?.length || 0,
    limit: data?.length || 0,
    items: data || [],
  };
}
