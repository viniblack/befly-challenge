import apiClient from "./apiClient"

export type Hotel = {
  place_id: string;
  nome_hotel_auxiliar: string;
  endereco_logradouro_auxiliar: string;
  endereco_bairro_auxiliar: string;
  municipio_fornecedor_auxiliar: string;
  endereco_completo_auxiliar: string;
  pais_fornecedor_auxiliar: string;
  telefone_fornecedor_auxiliar: string;
  cep_fornecedor_auxiliar: string;
  latitude_fornecedor_auxiliar: string;
  longitude_fornecedor_auxiliar: string;
  cadeia_auxiliar: string;
  bookingUrl: string;
  rating: string;
  rating_conforto: string;
  rating_limpeza: string;
  rating_localizacao: string;
  reviews: string;
  in_best_district_booking: string;
  cnpj: string;
  pointOfInterests: string;
  Estrelas: string;
  AddedDate: string;
};

export type HotelsResponse = {
  success: boolean;
  data: Hotel[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
}

const hotelAPI = {
  getHotels: async (
    params: {
      limit: number;
      offset: number;
      name?: string;
      city?: string;
      country?: string;
      rating?: string
    }): Promise<HotelsResponse> => {
    const res = await apiClient.get('/api/hotels',
      {
        params
      }
    )
    return res.data
  },

  getHotelDetails: async (place_id: string): Promise<Hotel> => {
    const res = await apiClient.get(`/api/hotels/${place_id}`)
    return res.data.data
  }
}

export default hotelAPI;
