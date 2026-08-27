import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Map } from 'lucide-react';

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const PHILIPPINES_CENTER = [12.8797, 121.7740];

function MapView({ students }) {
  return (
    <div className="bg-white rounded-[20px] border border-[#E8E2D6] shadow-[0_4px_18px_rgba(31,81,56,0.06)] p-6 md:p-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
         
          <span className="text-[14px] font-semibold text-[#1F5138]">Student Location Map</span>
        </div>
        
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
          {students.map((student) => (
            <Marker
              key={student.id}
              position={[student.lat, student.lng]}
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
