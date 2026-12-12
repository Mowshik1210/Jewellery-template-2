@echo off
cd /d "%~dp0"
if not exist images mkdir images
curl -f -L -o images\bride.jpg "https://images.unsplash.com/photo-1684868268327-7e5590bcfbd6?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\pink.jpg "https://images.unsplash.com/photo-1684868265715-03e19a3e0e00?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\smile.jpg "https://images.unsplash.com/photo-1756483560049-e7b2208f99a0?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\veil.jpg "https://images.unsplash.com/photo-1600685890506-593fdf55949b?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\sari.jpg "https://images.unsplash.com/photo-1617633150878-7df1d12a9a57?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\red.jpg "https://images.unsplash.com/photo-1594140700783-f9e70c7abc25?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\down.jpg "https://images.unsplash.com/photo-1570212773364-e30cd076539e?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\set.jpg "https://images.unsplash.com/photo-1640183298005-3a4497cc6a37?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\stone.jpg "https://images.unsplash.com/photo-1707222609380-fe23be31c883?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\chain.jpg "https://images.unsplash.com/photo-1787520542687-e2647225dc8f?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\haar.jpg "https://images.unsplash.com/photo-1751606615009-30f61ff1a510?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\layer.jpg "https://images.unsplash.com/photo-1788889488698-136eda40797a?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\jhumka.jpg "https://images.unsplash.com/photo-1762686130435-897de4b26aac?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\ear.jpg "https://images.unsplash.com/photo-1763578590148-fbac0711f3b2?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\bang.jpg "https://images.unsplash.com/photo-1760786933951-ce3791011d1e?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\stall.jpg "https://images.unsplash.com/photo-1760786933035-32da5ebb881c?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\kada.jpg "https://images.unsplash.com/photo-1728381031272-ba3f537feadd?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\zircon.jpg "https://images.unsplash.com/photo-1690175867343-2af70ea57537?auto=format&fit=crop&q=80&w=1200"
curl -f -L -o images\gold.jpg "https://images.unsplash.com/photo-1611107683227-e9060eccd846?auto=format&fit=crop&q=80&w=1200"
echo Done. Open index.html
pause
