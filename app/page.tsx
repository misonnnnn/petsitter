"use client"
import Image from "next/image";
import { useEffect, useState } from "react";
import DogGallery from "@/components/DogGallery";
import InquiryForm from "@/components/InquiryForm";
import { redirect } from "next/navigation";

export default function Home() {
	redirect('/pets/book');
}
