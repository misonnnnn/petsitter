import React, { useState } from "react"

export default function InquiryForm(){

    const [ form , setForm ] = useState({
        name: '',
        email: '',
        petName: '',
        phone_country_code: '',
        phone_number: '',
        date: '',
        notes: '',
        frequency: '',
        time: '',
    });

    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [frequency, setFrequency] = useState('one_time');
    const [time, setTime] = useState('morning');
    const [isBtnLoading, setIsBtnLoading] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement >) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const validateForm = () => {
        const newErrors: { [key: string]: string } = {};

        if (!form.name.trim()) 
            newErrors.name = "Name is required";
        if (!form.email.trim()) newErrors.email = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
            newErrors.email = "Invalid email format";

        if (!form.phone_country_code.trim())
            newErrors.phone_country_code = "Country code is required";
        if (!form.phone_number.trim())
            newErrors.phone_number = "Phone number is required";
        else if (!/^\d+$/.test(form.phone_number))
            newErrors.phone_number = "Phone number must be numeric";

        if (!form.date.trim()) 
            newErrors.date = "Date is required";
        else {
            const selectedDate = new Date(form.date);
            const today = new Date();
            today.setHours(0, 0, 0, 0); 
            if (selectedDate <= today) 
                newErrors.date = "Date must be in the future";
        }
        return newErrors;
    };
    

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setIsBtnLoading(true)
        
        const validationErrors = validateForm();
            if (Object.keys(validationErrors).length > 0) {
                setErrors(validationErrors);
                setIsBtnLoading(false)
                return;
        }
        const formattedForm = {
            ...form,
            phone_number: `${form.phone_country_code}${form.phone_number}`,
            frequency,
            time,
        };

        try {

            // get csrf from laravel
            await fetch("http://localhost:8000/sanctum/csrf-cookie", {
                credentials: "include",
            });

            const token = document.cookie.split("; ").find((row) => row.startsWith("XSRF-TOKEN="))?.split("=")[1];
            const response = await fetch('http://localhost:8000/pets/bookings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    "X-XSRF-TOKEN": decodeURIComponent(token ?? ""),
                },
                credentials: 'include',
                body: JSON.stringify(formattedForm),
            });


            if (!response.ok) {
                const data = await response.json().catch(() => ({}));
                if (response.status === 422 && data.errors) {
                    const formattedErrors: Record<string, string> = {};
                    for (const key in data.errors) {
                        formattedErrors[key] = data.errors[key][0]; 
                    }
                    setIsBtnLoading(false)
                    setErrors(formattedErrors);
                    return;
                }

                if ([429, 404, 419].includes(response.status) || response.status >= 500) {
                    setErrorMessage("Server error occurred. Please try again later.");
                    setShowErrorModal(true);
                    return;
                }

                // throw new Error(data.message || "Request failed");
            }


            // const data = await response.json();

            //assuming no errors from backend
            if(response.status== 204){
                //reset form
                setShowSuccessModal(true);
                setForm({
                    name: '',
                    email: '',
                    petName: '',
                    phone_country_code: '',
                    phone_number: '',
                    date: '',
                    notes: '',
                    frequency: '',
                    time: '',
                });

                setFrequency('one_time');
                setTime('morning');

                setErrors({});  
            }
        } catch (err) {
            console.error(err);
            setShowErrorModal(true);
        }finally {
            setIsBtnLoading(false); 
        }

    };
    
    return (
        <>
            <div className="mb-3">
                <p style={{fontWeight: '700', fontSize: '24px'}}>We’ll take your dog for a walk. Just tell us when!</p>
            </div>

            <div className="">
                <form onSubmit={handleSubmit} className="mt-5">
                    <div className="mb-3 mb-lg-4">
                        <label className="w-100">Name <span className="text-danger">*</span></label>
                        <input type="text" className="form-control form-control-sm shadow-none border-0 rounded-3 px-3" onChange={handleChange} name="name" value={form.name} placeholder="Your Name" />
                        {errors.name && <small className="fs_small text-danger" style={{fontWeight: '400'}}>{errors.name}</small>}
                    </div>
                    <div className="row">
                        <div className="col-12 col-md-6">
                            <div className="mb-3 mb-lg-4">
                                <label className="w-100">Email <span className="text-danger">*</span></label>
                                <input type="email" className="form-control form-control-sm shadow-none border-0 rounded-3 px-3" onChange={handleChange} name="email" value={form.email} placeholder="john@gmail.com" />
                                {errors.email && <small className="fs_small text-danger" style={{fontWeight: '400'}}>{errors.email}</small>}
                            </div>
                        </div>
                        
                        <div className="col-12 col-md-6">
                            <div className="mb-3 mb-lg-4">
                                <label className="w-100">Phone Number <span className="text-danger">*</span></label>
                                <div className="d-flex">
                                    <input type="text" className="form-control form-control-sm shadow-none border-0 rounded-3 px-3 me-2" onChange={handleChange} name="phone_country_code" value={form.phone_country_code}  placeholder="+63" style={{width: '60px'}} />
                                    <input type="text" className="form-control form-control-sm shadow-none border-0 rounded-3 px-3" onChange={handleChange} name="phone_number" value={form.phone_number} placeholder="XXXXXXXXX" />
                                </div>
                                {errors.phone_number && <small className="fs_small text-danger" style={{fontWeight: '400'}}>{errors.phone_number}</small>}
                            </div>
                        </div>
                    </div>


                    <div className="row">
                        <div className="col-12 col-md-6">
                            <div className="mb-3 mb-lg-4">
                                <label className="w-100">Frequency <span className="text-danger">*</span></label>
                                <div className="form_switch rounded-3 position-relative d-flex overflow-hidden">
                                    <div className={`form_switch_identifier rounded-3 ${frequency == 'one_time' ? 'form_switch_identifier_left' : 'form_switch_identifier_right'}`}></div>
                                    <div className="form_switch_toggle text-center w-50 start-0 cursor-pointer" onClick={()=>setFrequency('one_time')}>One Time</div>
                                    <div className="form_switch_toggle text-center w-50 start-0 cursor-pointer" onClick={()=>setFrequency('recurring')}>Reccurring</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-6">
                            <div className="mb-3 mb-lg-4">
                                <label className="w-100">Date <span className="text-danger">*</span></label>
                                <input type="date" className="form-control form-control-sm shadow-none border-0 rounded-3 px-3 text-center"  onChange={handleChange} name="date" value={form.date} placeholder="MM/DD/YYYY" />
                                {errors.date && <small className="fs_small text-danger" style={{fontWeight: '400'}}>{errors.date}</small>}
                            </div>
                        </div>
                    </div>

                    <div className="mb-3 mb-lg-4">
                        <label className="w-100">Time <span className="text-danger">*</span></label>
                        <div className="form_switch rounded-3 position-relative d-flex overflow-hidden">
                            <div className={`form_switch_identifier form_switch_identifier_time rounded-3 
                                ${time === 'morning' ? 'form_switch_identifier_time_left' : ''} 
                                ${time === 'afternoon' ? 'form_switch_identifier_time_middle' : ''} 
                                ${time === 'evening' ? 'form_switch_identifier_time_right' : ''}`}
                                ></div>
                            <div className="form_switch_toggle text-center w-50 start-0 cursor-pointer" onClick={()=>setTime('morning')}>Morning</div>
                            <div className="form_switch_toggle text-center w-50 start-0 cursor-pointer" onClick={()=>setTime('afternoon')}>Afternoon</div>
                            <div className="form_switch_toggle text-center w-50 start-0 cursor-pointer" onClick={()=>setTime('evening')}>Evening</div>
                        </div>
                    </div>

                    <div className="mb-3 mb-lg-5">
                        <label className="w-100">Notes </label>
                        <textarea className="form-control form-control-sm shadow-none border-0 rounded-3 px-3 text-start "  onChange={handleChange} name="notes" value={form.notes} placeholder="Notes for your sitter">

                        </textarea>
                        {errors.notes && <small className="fs_small text-danger" style={{fontWeight: '400'}}>{errors.notes}</small>}
                    </div>

                    <div className="mb-3 d-flex justify-content-center">
                        <button  className=" rounded-5 form_submit_btn" disabled={isBtnLoading} > { isBtnLoading ? 'Loading' : 'Schedule'} </button>
                    </div>
                </form>
            </div>

            {showSuccessModal && (
                <div className="modal-backdrop ">
                    <div className="modal-content rounded-3 p-4 text-center bg-white shadow">
                    <h4 className="mb-3 ">Success!</h4>
                    <p>Your booking was submitted successfully.</p>
                    <button className="btn modalSuccessBtn mt-3" onClick={() => setShowSuccessModal(false)}>OK</button>
                    </div>
                </div>
            )}

            {showErrorModal && (
                <div className="modal-backdrop ">
                    <div className="modal-content rounded-3 p-4 text-center bg-white shadow">
                    <h4 className="mb-3 text-danger">Error</h4>
                    <p>{errorMessage}</p>
                    <button className="btn btn-danger mt-3" onClick={() => setShowErrorModal(false)}>Close</button>
                    </div>
                </div>
            )}
        </>
    )
}