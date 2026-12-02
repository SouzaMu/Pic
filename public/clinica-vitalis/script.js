const specialtiesData = [
  {
    name: "Cardiologia",
    icon: "♥",
    description: "Prevenção cardiovascular, hipertensão, arritmias e avaliação pré-operatória com exames na própria clínica.",
    exams: ["Eletrocardiograma", "Ecocardiograma", "MAPA 24h & Holter"]
  },
  {
    name: "Dermatologia",
    icon: "✦",
    description: "Dermatologia clínica, mapeamento corporal de pintas, tratamento de acne, rosácea e procedimentos estéticos médicos.",
    exams: ["Dermatoscopia Digital", "Biópsia Cutânea", "Laser & Peelings"]
  },
  {
    name: "Ortopedia",
    icon: "✚",
    description: "Diagnóstico e reabilitação de lesões esportivas, coluna vertebral, joelho, ombro e medicina regenerativa.",
    exams: ["Ultrassonografia Articular", "Infiltração Guiada", "Avaliação Postural"]
  },
  {
    name: "Endocrinologia",
    icon: "◈",
    description: "Acompanhamento metabólico, distúrbios da tireoide, diabetes, reposição hormonal e emagrecimento saudável.",
    exams: ["Bioimpedância InBody", "Ultrassom de Tireoide", "Painel Metabólico"]
  },
  {
    name: "Clínica Geral",
    icon: "❖",
    description: "Check-up preventivo completo, diagnóstico clínico integrado e coordenação do cuidado contínuo do paciente.",
    exams: ["Check-up Executivo", "Exames Laboratoriais", "Rastreamento Preventivo"]
  }
];

const teamData = [
  {
    name: "Dr. Rafael Monteiro",
    specialty: "Cardiologia",
    crm: "CRM-SP 142.890 • RQE 68.412",
    education: "Graduado pela USP com residência em Cardiologia no InCor-HCFMUSP.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=80"
  },
  {
    name: "Dra. Camila Vasconcelos",
    specialty: "Dermatologia",
    crm: "CRM-SP 158.320 • RQE 74.109",
    education: "Especialista pela Sociedade Brasileira de Dermatologia (SBD) e UNIFESP.",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=80"
  },
  {
    name: "Dr. Lucas Prado",
    specialty: "Ortopedia",
    crm: "CRM-SP 163.745 • RQE 81.204",
    education: "Cirurgia do Joelho e Traumatologia Esportiva pela Santa Casa de São Paulo.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=80"
  },
  {
    name: "Dra. Beatriz Nogueira",
    specialty: "Endocrinologia",
    crm: "CRM-SP 171.908 • RQE 85.330",
    education: "Mestre em Endocrinologia e Metabologia pela UNICAMP, membro da SBEM.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80"
  }
];

const specialtiesGrid = document.getElementById("specialtiesGrid");
const teamGrid = document.getElementById("teamGrid");
let activeSpecFilter = "todas";

function renderSpecialties() {
  const filtered = activeSpecFilter === "todas"
    ? specialtiesData
    : specialtiesData.filter(s => s.name === activeSpecFilter);

  specialtiesGrid.innerHTML = filtered.map(spec => `
    <div class="bg-offwhite border border-slate-200 hover:border-sage rounded-2xl p-7 flex flex-col justify-between transition shadow-sm">
      <div>
        <div class="w-11 h-11 rounded-xl bg-petrol text-gold flex items-center justify-center text-lg mb-5">
          ${spec.icon}
        </div>
        <h3 class="font-serif text-2xl font-semibold text-petrol mb-2.5">${spec.name}</h3>
        <p class="text-slateText text-sm leading-relaxed mb-5">${spec.description}</p>
        <div class="border-t border-slate-200 pt-4 mb-6">
          <p class="text-[11px] uppercase tracking-wider text-sage font-semibold mb-2">Exames na Unidade</p>
          <ul class="space-y-1.5 text-xs text-petrol">
            ${spec.exams.map(exam => `<li>• ${exam}</li>`).join("")}
          </ul>
        </div>
      </div>
      <button onclick="selectForBooking('${spec.name}', 'Sem preferência')" class="w-full border border-petrol text-petrol hover:bg-petrol hover:text-white font-medium py-2.5 rounded-lg text-xs uppercase tracking-wider transition">
        Agendar ${spec.name}
      </button>
    </div>
  `).join("");
}

function renderTeam() {
  teamGrid.innerHTML = teamData.map(doc => `
    <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition">
      <div>
        <div class="h-64 overflow-hidden bg-slate-200">
          <img src="${doc.image}" alt="${doc.name}" class="w-full h-full object-cover object-top" />
        </div>
        <div class="p-6">
          <span class="inline-block text-[11px] font-semibold uppercase tracking-wider text-sage bg-sage/10 px-2.5 py-1 rounded-md mb-2">
            ${doc.specialty}
          </span>
          <h3 class="font-serif text-2xl font-semibold text-petrol">${doc.name}</h3>
          <p class="text-xs text-gold font-medium mt-0.5 mb-3">${doc.crm}</p>
          <p class="text-slateText text-xs leading-relaxed">${doc.education}</p>
        </div>
      </div>
      <div class="px-6 pb-6">
        <button onclick="selectForBooking('${doc.specialty}', '${doc.name}')" class="w-full bg-sand hover:bg-petrol text-petrol hover:text-white font-medium py-2.5 rounded-lg text-xs uppercase tracking-wider transition">
          Agendar com Especialista
        </button>
      </div>
    </div>
  `).join("");
}

function selectForBooking(specialty, doctor) {
  const specSelect = document.getElementById("specialtySelect");
  const docSelect = document.getElementById("doctorSelect");
  if (specSelect) specSelect.value = specialty;
  if (docSelect) docSelect.value = doctor;
  document.getElementById("contato").scrollIntoView({ behavior: "smooth" });
}

// Filtros de especialidades
document.querySelectorAll(".spec-filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".spec-filter-btn").forEach(b => {
      b.classList.remove("bg-petrol", "text-white");
      b.classList.add("bg-sand", "text-slateText");
    });
    btn.classList.add("bg-petrol", "text-white");
    btn.classList.remove("bg-sand", "text-slateText");
    activeSpecFilter = btn.dataset.filter;
    renderSpecialties();
  });
});

// Campo condicional de convênio
const attendanceSelect = document.getElementById("attendanceType");
const insuranceField = document.getElementById("insuranceField");
attendanceSelect.addEventListener("change", () => {
  if (attendanceSelect.value === "Convênio") {
    insuranceField.classList.remove("hidden");
  } else {
    insuranceField.classList.add("hidden");
  }
});

// Submissão do formulário
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("patientName").value;
  const specialty = document.getElementById("specialtySelect").value;
  const doctor = document.getElementById("doctorSelect").value;
  const date = document.getElementById("preferredDate").value.split("-").reverse().join("/");
  const type = document.getElementById("attendanceType").value;
  const insurance = document.getElementById("insuranceName").value;
  const protocol = `VIT-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;

  const modalInfo = type === "Convênio" && insurance ? `${type} (${insurance})` : type;

  document.getElementById("protocolNumber").textContent = protocol;
  document.getElementById("protocolSummary").textContent =
    `Paciente: ${name} | Especialidade: ${specialty} (${doctor}) | Data desejada: ${date} | Modalidade: ${modalInfo}. Nenhum agendamento foi enviado.`;

  document.getElementById("protocolBox").classList.remove("hidden");
});

// Data mínima
const dateField = document.getElementById("preferredDate");
if (dateField) {
  const today = new Date().toISOString().split("T")[0];
  dateField.min = today;
  dateField.value = today;
}

renderSpecialties();
renderTeam();
