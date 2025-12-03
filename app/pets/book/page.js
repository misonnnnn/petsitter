"use client"
import Image from "next/image";
import { useEffect, useState } from "react";
import DogGallery from "@/components/DogGallery";
import InquiryForm from "@/components/InquiryForm";

export default function PetsBook() {
	return (
		<>	
			<div className="row m-0">
                <div className="col-12 col-lg-6 p-0" style={{background: '#535973'}}>
					<div className="w-100 first_panel" >
						<div className="d-flex align-items-center justify-content-start justify-content-md-center ">
							<div>
								<Image alt="pawtastic.svg" src="/icon.svg" height={64} width={64}  className="w-full h-auto object-cover"></Image>
							</div>
							<p className="m-0 ms-4 text-header ">PAWTASTIC</p>
						</div>

						<div className="mt-5">
							<p style={{fontWeight: '700', fontSize: '24px'}}>Expert care for your furry, feathery, or scaley friend</p>
						</div>

						<div className="mt-5">
							<p style={{fontWeight: '300', fontSize: '20px'}}>
								We know how stressful it is to leave your pets at home alone. We’re a team of experienced animal caregivers, well connected to local veterinarians. Trust us to love them like our own, and to keep them safe and happy till you’re home.
							</p>
						</div>

						<div className="mt-5 ">
							<DogGallery />
						</div>
					</div>
                </div>

                <div className="col-12 col-lg-6 p-0" style={{background: '#F7ECEB'}}>
					<div className="second_panel">
						<div className="">
							<InquiryForm />
						</div>
					</div>
                </div>
            </div> 
		</>
	);
}
