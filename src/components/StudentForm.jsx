import { useState } from 'react';
import { UserPlus, AlertCircle } from 'lucide-react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const courses = [
  'BSIT-MWA',
  'BS-Architecture',
  'Dentistry',
  'BS-Nursing',
];

function StudentForm({ onRegister }) {
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [course, setCourse] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [geoError, setGeoError] = useState('');

  function validate() {
    const nextErrors = {};

    if (email.trim() === '') { nextErrors.email = 'Email is required';
    } 
    else if (!EMAIL_PATTERN.test(email.trim())){nextErrors.email = 'Enter a valid email';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function resetForm() {
    setFirstname('');
    setLastname('');
    setCourse('');
    setEmail('');
    setAddress('');
    setErrors({});
    setGeoError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setGeoError('');

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const query = encodeURIComponent(address.trim());
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${query}`
      );
     
     
      const results = await response.json();

      if (!results || results.length === 0) {
        setGeoError('We could not locate that address. Please check it and try again.');
        setIsSubmitting(false);
        return;
      } else { 
        const { lat, lon } = results[0];

    onRegister({
      id: Date.now(),
      firstname: firstname.trim(),
      lastname: lastname.trim(),
      course,
      email: email.trim(),
      address: address.trim(),
      lat: parseFloat(lat),
      lng: parseFloat(lon),
      registeredAt: new Date().toISOString(),
       
    
    
    
    });
     resetForm();
      
    }
    } catch {
      setGeoError('Something went wrong while locating that address. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-white rounded-[20px] 
    border border-[#E8E2D6] 
    shadow-[0_4px_18px_rgba(31,81,56,0.06)] p-8">
     
      <div className="flex items-center gap-2 mb-1">
        <UserPlus size={16} className="text-[#8B6B4A]" />
        <span className="text-[12px] 
        font-semibold uppercase 
        tracking-wide text-[#8B6B4A]">
          Register Student
        </span>
      </div>
      <p className="text-[13px] 
      text-[#6B7A70] mb-6">Add a new student to the system</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label className="block text-[13.5px] 
          font-medium 
          text-[#243128] mb-2">
            Firstname</label>
         
          <input
            type="text"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            placeholder="Enter firstname"
            className="w-full h-[54px] rounded-[14px]
             border border-[#E8E2D6] 
             bg-[#F6F4EE] 
             px-4 text-[15px] 
             text-[#243128] 
             outline-none 
             focus:border-[#1F5138] 
             focus:ring-4 focus:ring-[#C8A96A]/30 focus:bg-white transition-all duration-200" />
        
        
          {errors.firstname && (
            <p className="mt-1.5 text-[12.5px] 
                          font-medium text-[#B3413A] 
                          flex items-center gap-1">
             
             
              <AlertCircle size={13} /> {errors.firstname}
            </p>
        
        
        
        )}
        </div>

        <div>
          <label className="block text-[13.5px] 
                            font-medium text-[#243128] mb-2">Lastname</label>
          
          <input
            type="text"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            placeholder="Enter lastname"
            className="w-full h-[54px] 
                      rounded-[14px] border 
                      border-[#E8E2D6] 
                      bg-[#F6F4EE] px-4 
                      text-[15px] 
                      text-[#243128] 
                      outline-none 
                      focus:border-[#1F5138] 
                      focus:ring-4 
                      focus:ring-[#C8A96A]/30 
                      focus:bg-white 
                      transition-all duration-200"
          />
          {errors.lastname && (
            <p className="mt-1.5 text-[12.5px] 
                            font-medium 
                            text-[#B3413A] f
                            lex items-center gap-1">
             
             
              <AlertCircle size={13} /> {errors.lastname}
            </p>
       
       
       )}
        </div>

        <div>
          <label className="block text-[13.5px] 
                        font-medium 
                        text-[#243128] mb-2">Course</label>
          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="w-full h-[54px] 
                      rounded-[14px] border 
                      border-[#E8E2D6] 
                      bg-[#F6F4EE] 
                      px-4 text-[15px] 
                      text-[#243128] outline-none 
                      focus:border-[#1F5138] 
                      focus:ring-4 focus:ring-[#C8A96A]/30 
                      focus:bg-white transition-all 
                      duration-200">
           
            <option value="">Select program </option>
            {courses.map((c) => (
                  <option key={c} value={c}>{c}</option>
            ))}



          </select>

          {errors.course && (
            <p className="mt-1.5 text-[12.5px] 
                        font-medium text-[#B3413A] 
                        flex items-center gap-1">
              <AlertCircle size={13} /> {errors.course}
            </p>
          )}
        </div>

        <div>
          <label className="block text-[13.5px] 
                            font-medium text-[#243128] mb-2">Email</label>
         
         
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter a valid email address"
            className="w-full h-[54px] 
                rounded-[14px] border 
                border-[#E8E2D6] 
                bg-[#F6F4EE] px-4 
                text-[15px] text-[#243128] 
                outline-none 
                focus:border-[#1F5138] 
                focus:ring-4
                 focus:ring-[#C8A96A]/30 
                 focus:bg-white
                  transition-all duration-200"/>

          {errors.email && (
            <p className="mt-1.5 text-[12.5px] 
            font-medium text-[#B3413A] 
            flex items-center gap-1">
             
              <AlertCircle size={13} /> {errors.email}
            </p>
         
         
         )}
        </div>

        <div>
          <label className="block text-[13.5px] 
          font-medium text-[#243128] mb-2">Address</label>


          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Used for geolocation on the map"
            className="w-full h-[54px]
             rounded-[14px] border
              border-[#E8E2D6] bg-[#F6F4EE] 
              px-4 text-[15px] 
              text-[#243128] outline-none
               focus:border-[#1F5138]
                focus:ring-4 
                focus:ring-[#C8A96A]/30 
                focus:bg-white 
                transition-all duration-200"/>
        
          {errors.address && (
            <p className="mt-1.5 text-[12.5px] 
            font-medium text-[#B3413A] 
            flex items-center gap-1">


              <AlertCircle size={13} /> {errors.address}
            </p>
          )}
        </div>

        {geoError && (
          <div className="rounded-[14px] 
          bg-[#FBEAEA] border-l-4 
          border-[#B3413A] px-4 py-3 
          text-[13.5px] 
          font-medium text-[#243128]">
          
            {geoError}
          </div>
        )}

        <div className="flex flex-wrap gap-3 mt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="h-[50px] 
            px-6 rounded-[14px]
             bg-[#1F5138]
             text-white 
            text-[14.5px] 
            font-semibold
             hover:bg-[#163C29] 
             disabled:opacity-60 
             disabled:cursor-not-allowed
              transition-colors duration-200">
           
            {isSubmitting ? 'Locating address…' : 'Register Student'}
          </button>

          <button
            type="button"
            onClick={resetForm}
            className="h-[50px] px-6 rounded-[14px] 
            bg-white text-[#8B6B4A] text-[14.5px]
             font-semibold border border-[#8B6B4A]
              hover:bg-[#F6F4EE] 
              transition-colors duration-200"
          >
            Clear Form
          </button>





          
        </div>
      </form>
    </div>
  );
}

export default StudentForm;