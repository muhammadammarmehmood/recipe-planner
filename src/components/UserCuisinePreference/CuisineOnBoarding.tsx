import { Box, Chip, Icon, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import type { Areas } from "../../DTO/Response/AreaResponse";
import { getAreas } from "../../services/area-service";

interface CuisineOnboardingProps {
    onSelect: (area: string) => void;
}


export default function CuisineOnboarding(props : CuisineOnboardingProps) {

    const [selectedCuisine, setSelectCuisine] = useState<Areas | null>(null);

    const areas : Areas[] =  useAreas();

    return (


        <Box
            sx={{
                minHeight: '100dvh',
                bgcolor: 'background.default',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                p: 3,
            }}>

            <Box sx={{ height: '20dvh' }}>

                <Typography variant="h3">
                    What cuisine are you in the mood for?
                </Typography>
                <Typography variant="body2" color="text.secondary" >
                    Pick one to start — change it any time from the home page.
                </Typography>
            </Box>
            <Box sx={{ height: '80dvh' }}>
                <Stack spacing={2} direction={"row"}>
                    {
                        areas.map((c: Areas) => {

                            return (
                                <Chip
                                    key={`${c.areaName}-${c.country}`}
                                    label={c.country}
                                    icon={<Icon>add</Icon>}
                                    color="primary"
                                     onClick={() => handleClick(c)} 
                                    variant={selectedCuisine?.areaName == c.areaName ? 'filled' : 'outlined'}>
                                </Chip>
                            );
                        })
                    }
                </Stack>
            </Box>
        </Box>
    );


    function handleClick(c: Areas){

        setSelectCuisine(c);
        props.onSelect(c.areaName);
        
    }
}

function useAreas() {
  const [areas, setAreas] = useState<Areas[]>([]);

  useEffect(() => {
    let isMounted = true;
    const loadAreas = async () => {
      try {
        const areaList = await getAreas();
        if (isMounted) setAreas(areaList);
      } catch (err) {
        console.error("Failed to load areas:", err);
      }
    };
    loadAreas();
    return () => { isMounted = false; };
  }, []);
  console.log("Areas:", areas);
  return areas;
}