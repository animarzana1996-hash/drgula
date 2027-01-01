window.DR_GULA_BRANCHES = {
    "rodeo": {
        name: "Rodeo del Medio (Maipú)",
        address: "Rufino Ortega y Ruta 50",
        phoneLabel: "2612 40-5621",
        whatsapp: "5492612405621",
        contactUrl: "https://wa.me/5492612405621",
        locationUrl: "https://tr.ee/cakyyZEnjO"
    },
    "san-roque": {
        name: "San Roque (Maipú)",
        address: "Marcos Flores y 5 de Abril",
        phoneLabel: "2613 84-6912",
        whatsapp: "5492613846912",
        contactUrl: "https://wa.me/5492613846912",
        locationUrl: "https://tr.ee/5_HVmVl0xo"
    },
    "san-martin": {
        name: "San Martín",
        address: "Pueyrredón y Rivadavia",
        phoneLabel: "2613 82-8329",
        whatsapp: "5492613828329",
        contactUrl: "https://wa.me/5492613828329",
        locationUrl: "https://tr.ee/6u8KndEtrD"
    }
};

window.getBranchWhatsappUrl = function (branchKey, message) {
    const branch = window.DR_GULA_BRANCHES?.[branchKey];
    if (!branch) return null;
    const cleanPhone = String(branch.whatsapp || "").replace(/\D/g, "");
    if (!cleanPhone) return null;
    return message
        ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
        : `https://wa.me/${cleanPhone}`;
};

window.buildBranchOrderUrl = function (branchKey, message) {
    const branch = window.DR_GULA_BRANCHES?.[branchKey];
    if (!branch) return null;
    return window.getBranchWhatsappUrl(branchKey, message) || branch.contactUrl || null;
};