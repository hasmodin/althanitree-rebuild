
function convertGregorianToHijiri(gregorianDateStr, targetHijiriInputId) {
  const hijiriInput = document.getElementById(targetHijiriInputId);
  if (!hijiriInput) return;

  if (!gregorianDateStr) {
    hijiriInput.value = '';
    return;
  }

  try {
    // Parse Gregorian YYYY-MM-DD and output strict Hijri iYYYY-iMM-iDD
    const hijriDate = moment(gregorianDateStr, 'YYYY-MM-DD').format('iDD/iMM/iYYYY');
    
    hijiriInput.value = hijriDate; // Result: "1445-12-11"
  } catch (error) {
    console.error('Error converting date to Hijri:', error);
  }
}

