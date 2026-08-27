import { useState } from 'react';
import { Table, Modal } from 'react-bootstrap';
import { Trash2, Users2, AlertTriangle } from 'lucide-react';

function StudentTable({ students, onDelete }) {
  const [studentPendingDelete, setStudentPendingDelete] = useState(null);

  function handleConfirmDelete() {
    onDelete(studentPendingDelete.id);
    setStudentPendingDelete(null);
  }

  return (
    <>
      <div className="bg-white rounded-[20px] border 
      border-[#E8E2D6]
       shadow-[0_4px_18px_rgba(31,81,56,0.06)] p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center
         sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-semibold text-[#1F5138]">Registered Students</h2>
            <p className="text-[13px] text-[#6B7A70]">All student records and active markers</p>
          </div>

          <span className="flex items-center 
          gap-1.5 text-[12.5px]
           font-semibold text-[#1F5138] bg-[#EAF3EC] 
           rounded-full px-3.5 py-1.5">
            <Users2 size={14} />
            {students.length}
          </span>
        </div>

        <div className="table-scroll overflow-x-auto rounded-[14px] border border-[#E8E2D6]">
          <Table hover responsive className="mb-0 align-middle">
            <thead>
            
            
              <tr className="text-[12px] font-semibold uppercase tracking-wide text-[#8B6B4A]">
                <th className="py-3 px-4 bg-[#F6F4EE]">#</th>
                <th className="py-3 px-4 bg-[#F6F4EE]">Student</th>
                <th className="py-3 px-4 bg-[#F6F4EE]">Course</th>
                <th className="py-3 px-4 bg-[#F6F4EE]">Email</th>
                <th className="py-3 px-4 bg-[#F6F4EE]">Address</th>
                <th className="py-3 px-4 bg-[#F6F4EE]">Coordinates</th>
                <th className="py-3 px-4 bg-[#F6F4EE] text-right">Action</th>
              </tr>
           
           
            </thead>
            <tbody>
              {students.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[13.5px] text-[#6B7A70]">
                    No students registered yet. Use the form above to add your first record.
                  </td>
                </tr>
              )}
              {students.map((student, index) => (
                <tr key={student.id} className="text-[14px] text-[#243128]">
                  <td className="py-4 px-4 text-[#6B7A70]">{index + 1}</td>
                  <td className="py-4 px-4">{student.firstname} {student.lastname}</td>
                  <td className="py-4 px-4 text-[#8B6B4A]">{student.course}</td>
                  <td className="py-4 px-4 text-[#1F5138]">{student.email}</td>
                  <td className="py-4 px-4 text-[#6B7A70]">{student.address}</td>
                  <td className="py-4 px-4 text-[#6B7A70]">
                    {student.lat.toFixed(4)}, {student.lng.toFixed(4)}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => setStudentPendingDelete(student)}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#B3413A] hover:bg-[#FBEAEA] transition-colors duration-200"
                      aria-label={`Delete ${student.firstname} ${student.lastname}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </div>

      <Modal
        show={studentPendingDelete !== null}
        onHide={() => setStudentPendingDelete(null)}
        centered
        contentClassName="border-0 rounded-[20px] overflow-hidden">


        <div className="p-8">
          <div className="w-12 h-12 rounded-full bg-[#FBEAEA] 
          text-[#B3413A] flex
           items-center
            justify-center mb-5">
            <AlertTriangle size={22} />


          </div>
          <h3 className="text-lg font-semibold text-[#1F5138] mb-2">Confirm Deletion</h3>
         
          <p className="text-[13.5px] text-[#6B7A70] leading-relaxed mb-2">
            Are you sure you want to permanently remove{' '}
            {studentPendingDelete ? (
              <span className="font-medium text-[#243128]">
                {studentPendingDelete.firstname} {studentPendingDelete.lastname}
              </span>
            ) : (
              'this student'
            )}
            's record? This action cannot be undone.
          </p>
        
          <span className="block h-[2px] w-12 bg-[#C8A96A] rounded-full my-5" />
         
         
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleConfirmDelete}
              className="h-[48px] px-6 rounded-[14px] 
              bg-[#B3413A]
               text-white
                text-[14px] 
                font-semibold
                 hover:bg-[#96332D] 
                 transition-colors duration-200" 
                 
                 >Delete
            </button>


            <button
              type="button"
              onClick={() => setStudentPendingDelete(null)}
              className="h-[48px] px-6 rounded-[14px] 
              bg-white text-[#8B6B4A] 
              text-[14px]
               font-semibold border 
              border-[#8B6B4A] hover:bg-[#F6F4EE]
               transition-colors duration-200"
            > Cancel
            </button>
          
          
          
          </div>
        </div>
      </Modal>
    </>
  );
}

export default StudentTable;