import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Map } from 'lucide-react';

const PHILIPPINES_CENTER = [12.8797, 121.7740];

const markerIcon = new L.DivIcon({
  className: '',
  html: `
    <div style="
      width: 26px;
      height: 26px;
      border-radius: 50% 50% 50% 0;
      background: #1F5138;
      border: 3px solid #ffffff;
      box-shadow: 0 4px 10px rgba(31,81,56,0.35);
      transform: rotate(-45deg);
    "></div>
  `,
  iconSize: [26, 26],
  iconAnchor: [13, 26],
  popupAnchor: [0, -26],
});

function FlyToNewStudent({ students }) {
  const map = useMap();
  const prevCount = useRef(students.length);

  useEffect(() => {
    if (students.length > prevCount.current) {
      const latest = students[students.length - 1];
      map.flyTo([latest.lat, latest.lng], 12, { duration: 2 });
    }
    prevCount.current = students.length;
  }, [students, map]);

  return null;
}

function MapView({ students }) {
  return (
    <div className="bg-white rounded-[20px] 
    border border-[#E8E2D6] 
    shadow-[0_4px_18px_rgba(31,81,56,0.06)] 
    p-6 md:p-8 h-full flex flex-col">


      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Map size={16} className="text-[#8B6B4A]" />
          <span className="text-[14px] font-semibold text-[#1F5138]">Student Location Map</span>
        </div>


        <span className="text-[11px] 
        font-medium uppercase 
        tracking-wide text-[#8B6B4A] 
        
        border border-[#E8E2D6] rounded-full px-3 py-1">
          Map Mode
        </span>

      </div>


      <div className="flex-1 min-h-[420px] rounded-[18px] overflow-hidden border border-[#E8E2D6]">
       
        <MapContainer
          center={PHILIPPINES_CENTER}
          zoom={6}
          scrollWheelZoom={true}
          style={{ width: '100%', height: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <FlyToNewStudent students={students} />

          {students.map((student) => (
            <Marker
              key={student.id}
              position={[student.lat, student.lng]}
              icon={markerIcon}
            >
              <Popup>
                <div style={{ fontFamily: 'Poppins, sans-serif', minWidth: '160px' }}>
                  <p style={{ margin: 0, fontWeight: 600, color: '#1F5138', fontSize: '14px' }}>
                    {student.firstname} {student.lastname}
                  </p>


                  <p style={{ margin: '4px 0 0', fontSize: '12.5px', color: '#8B6B4A' }}>
                    {student.course}
                  </p>

                  <p style={{ margin: '6px 0 0', fontSize: '12.5px', color: '#243128' }}>
                    {student.email}
                  </p>


                  <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#6B7A70' }}>
                    {student.address}
                  </p>

                  
                </div>
              </Popup>
           
            </Marker>
          ))}


          
        </MapContainer>
      </div>
    </div>
  );
}

export default MapView;