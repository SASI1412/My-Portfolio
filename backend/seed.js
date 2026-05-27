require('dotenv').config();
const mongoose = require('mongoose');

// Import models
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Certification = require('./models/Certification');
const Course = require('./models/Course');
const Achievement = require('./models/Achievement');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/vlsi-portfolio';

// Premium VLSI Portfolio Data
const projects = [
  {
    title: 'ASIC Design of a 16-bit RISC Processor',
    description: 'Designed and verified a 16-bit RISC processor from scratch in Verilog. Optimized the datapath and control unit, performed synthesis using Synopsys Design Compiler, and achieved a maximum clock frequency of 400 MHz. Implemented 5-stage pipelining with hazard detection and forwarding units.',
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop',
    reportUrl: 'https://github.com/SASI1412/16bit-RISC-Processor'
  },
  {
    title: 'FPGA-based Real-time Video Processing System',
    description: 'Implemented a real-time Sobel edge detection filter on a Xilinx Artix-7 FPGA using VHDL. Processed live HDMI video input stream (720p @ 60fps) with minimal latency. Managed memory access with an AXI-Stream interface and custom DDR3 memory controller.',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
    reportUrl: 'https://github.com/SASI1412/FPGA-Video-Processor'
  },
  {
    title: 'Low-Power 8-bit SAR ADC Design',
    description: 'Designed a low-power Successive Approximation Register (SAR) Analog-to-Digital Converter in Cadence Virtuoso using a 180nm CMOS technology node. Optimized the CDAC DAC array layout to minimize parasitic mismatch, achieving an ENOB of 7.4 bits and a power consumption of only 12 µW at 100 kS/s.',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    reportUrl: 'https://github.com/SASI1412/SAR-ADC-180nm'
  }
];

const skills = [
  // HDL & Verification
  { name: 'Verilog HDL', level: 'Expert', category: 'HDL & Verification' },
  { name: 'SystemVerilog', level: 'Advanced', category: 'HDL & Verification' },
  { name: 'UVM (Universal Verification Methodology)', level: 'Intermediate', category: 'HDL & Verification' },
  { name: 'VHDL', level: 'Advanced', category: 'HDL & Verification' },
  { name: 'ModelSim / QuestaSim', level: 'Expert', category: 'HDL & Verification' },
  
  // EDA Tools & PnR
  { name: 'Synopsys Design Compiler', level: 'Advanced', category: 'EDA Tools & PnR' },
  { name: 'Cadence Innovus', level: 'Intermediate', category: 'EDA Tools & PnR' },
  { name: 'Cadence Virtuoso', level: 'Advanced', category: 'EDA Tools & PnR' },
  { name: 'PrimeTime (STA)', level: 'Advanced', category: 'EDA Tools & PnR' },
  { name: 'Xilinx Vivado', level: 'Expert', category: 'EDA Tools & PnR' },
  
  // Circuit Design
  { name: 'CMOS Analog Design', level: 'Advanced', category: 'Circuit Design' },
  { name: 'Digital Logic Design', level: 'Expert', category: 'Circuit Design' },
  { name: 'LTspice / HSPICE', level: 'Expert', category: 'Circuit Design' },
  
  // Programming & Scripting
  { name: 'Tcl Scripting', level: 'Advanced', category: 'Programming & Scripting' },
  { name: 'Python', level: 'Advanced', category: 'Programming & Scripting' },
  { name: 'C / C++', level: 'Intermediate', category: 'Programming & Scripting' },
  { name: 'Linux / Bash Shell', level: 'Advanced', category: 'Programming & Scripting' }
];

const certifications = [
  {
    name: 'Advanced VLSI Design & Verification',
    issuer: 'Maven Silicon',
    date: '2025',
    link: 'https://www.maven-silicon.com/'
  },
  {
    name: 'FPGA Design Flows using Vivado',
    issuer: 'Xilinx/AMD',
    date: '2024',
    link: 'https://www.xilinx.com/'
  },
  {
    name: 'ASIC Physical Design Foundations',
    issuer: 'Synopsys',
    date: '2025',
    link: 'https://www.synopsys.com/'
  }
];

const courses = [
  { title: 'Introduction to VLSI Systems', provider: 'NPTEL / IIT Madras' },
  { title: 'CMOS Analog IC Design', provider: 'NPTEL / IIT Bangalore' },
  { title: 'Digital System Design with SystemVerilog', provider: 'University Course' }
];

const achievements = [
  {
    title: '1st Place at National VLSI Design Hackathon (2025)',
    description: 'Designed an energy-efficient hardware accelerator for CNN inference on FPGA, outperforming over 150 student groups nationwide.'
  },
  {
    title: 'Published Research Paper',
    description: 'Co-authored a paper on "Energy-Efficient SAR ADC Design for Biomedical Implants" published in the IEEE Student Conference Proceedings.'
  },
  {
    title: 'Academic Excellence Award',
    description: 'Received a departmental scholarship for ranking in the top 3% of the Electronics & Communication Engineering branch.'
  }
];

async function seedDatabase() {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB. Cleansing existing records...');

    // Clear old data
    await Project.deleteMany({});
    await Skill.deleteMany({});
    await Certification.deleteMany({});
    await Course.deleteMany({});
    await Achievement.deleteMany({});
    console.log('Old records deleted.');

    // Seed new data
    console.log('Seeding projects...');
    await Project.insertMany(projects);

    console.log('Seeding skills...');
    await Skill.insertMany(skills);

    console.log('Seeding certifications...');
    await Certification.insertMany(certifications);

    console.log('Seeding courses...');
    await Course.insertMany(courses);

    console.log('Seeding achievements...');
    await Achievement.insertMany(achievements);

    console.log('Database seeded successfully with premium VLSI portfolio data!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
    console.log('Database connection closed.');
  }
}

seedDatabase();
