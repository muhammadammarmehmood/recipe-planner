import { fetchAreas } from "../api/recipe-client";
import { transformArea, type Areas, type RawAreaResponse } from "../DTO/Response/AreaResponse";


export const getAreas = async (): Promise<Areas[]> => {
    const rawData : RawAreaResponse[] = await fetchAreas();
    return (rawData || []).map((data: RawAreaResponse) => transformArea(data));
}
