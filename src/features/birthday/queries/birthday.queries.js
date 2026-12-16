import { queryOptions } from "@tanstack/react-query";
import { createQueryKeys } from "@/shared/lib/query";
import { birthdayAPI } from "../api/birthday.api";

export const birthdayKeys = createQueryKeys("birthday");

export const birthdayQueries = {
  /**
   * Bugungi tabrik. Kun bo'yi o'zgarmaydi, shuning uchun 30 daqiqa yangi
   * hisoblanadi — yarim tundan keyin ochiq qolgan sahifa ham ertasi kuni
   * eski tabrikni uzoq ko'rsatib turmaydi.
   *
   * ⚠️ `retry: false`: bu bezak — server javob bermasa banner shunchaki
   * chiqmaydi, bosh sahifa qayta urinishlar bilan band bo'lmaydi.
   */
  my: () =>
    queryOptions({
      queryKey: [...birthdayKeys.all, "my"],
      queryFn: () => birthdayAPI.getMy().then((r) => r.data.data),
      staleTime: 30 * 60 * 1000,
      retry: false,
    }),
};
