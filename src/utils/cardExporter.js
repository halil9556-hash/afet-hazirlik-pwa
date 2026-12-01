/**

 *
 * @param {Object} cardData 
 * @param {Object} [householdData] 
 * @returns {string} 
 */
export function exportEmergencyCardAsPNG(cardData = {}, householdData = {}) {
  const WIDTH = 1080;
  const HEIGHT = 1920;
  const PADDING_X = 64;
  const CARD_WIDTH = WIDTH - PADDING_X * 2;
  const FONT_STACK =
    'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Tarayıcı Canvas 2D bağlamını oluşturamadı.');
  }

  
  const drawRoundedRect = (x, y, w, h, r) => {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  };

 
  const getWrappedLines = (text, maxWidth, font) => {
    const cleanText = String(text || '').trim();
    if (!cleanText) return [];

    ctx.font = font;
    const words = cleanText.split(/\s+/);
    const lines = [];
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(testLine).width <= maxWidth) {
        currentLine = testLine;
      } else {
        if (currentLine) lines.push(currentLine);
        
        if (ctx.measureText(word).width > maxWidth) {
          let chunk = '';
          for (const char of word) {
            if (ctx.measureText(chunk + char).width <= maxWidth) {
              chunk += char;
            } else {
              lines.push(chunk);
              chunk = char;
            }
          }
          currentLine = chunk;
        } else {
          currentLine = word;
        }
      }
    }

    if (currentLine) {
      lines.push(currentLine);
    }

    return lines;
  };

  
  const drawLines = (lines, x, startY, lineHeight, font, color) => {
    ctx.font = font;
    ctx.fillStyle = color;
    let y = startY;
    for (const line of lines) {
      ctx.fillText(line, x, y);
      y += lineHeight;
    }
    return y;
  };

  
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  
  ctx.strokeStyle = '#262626';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, WIDTH - 4, HEIGHT - 4);

  
  const HEADER_HEIGHT = 250;
  ctx.fillStyle = '#F97316';
  ctx.fillRect(0, 0, WIDTH, HEADER_HEIGHT);

  
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, HEADER_HEIGHT - 8, WIDTH, 8);

  
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `900 52px ${FONT_STACK}`;
  ctx.fillText('ACİL DURUM', WIDTH / 2, 86);
  ctx.font = `900 54px ${FONT_STACK}`;
  ctx.fillText('AİLE BULUŞMA KARTI', WIDTH / 2, 154);

  
  const totalPeople =
    Number(householdData?.totalPeople) ||
    (Number(householdData?.adults) || 0) +
      (Number(householdData?.children) || 0) +
      (Number(householdData?.elderly) || 0);

  const dateStr = new Date().toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  ctx.font = `700 24px ${FONT_STACK}`;
  ctx.fillStyle = '#000000';
  const metaText =
    totalPeople > 0
      ? `GÜNCELLEME: ${dateStr}  •  HANE: ${totalPeople} KİŞİ`
      : `GÜNCELLEME: ${dateStr}  •  ÇEVRİMDIŞI KİLİT EKRANI KARTI`;
  ctx.fillText(metaText, WIDTH / 2, 214);

  
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  let cursorY = HEADER_HEIGHT + 44;

  
  const drawInfoSection = ({
    badgeText,
    valueLines,
    subLines = [],
    accentColor = '#F97316',
    valueFont = `800 38px ${FONT_STACK}`,
    valueLineHeight = 48,
  }) => {
    const innerPadX = 36;
    const innerPadY = 30;
    const badgeHeight = 36;
    const gapAfterBadge = 16;

    const contentHeight =
      innerPadY * 2 +
      badgeHeight +
      gapAfterBadge +
      valueLines.length * valueLineHeight +
      (subLines.length > 0 ? 12 + subLines.length * 36 : 0);

    
    drawRoundedRect(PADDING_X, cursorY, CARD_WIDTH, contentHeight, 24);
    ctx.fillStyle = '#121212';
    ctx.fill();

    
    ctx.strokeStyle = '#262626';
    ctx.lineWidth = 3;
    ctx.stroke();

    
    drawRoundedRect(PADDING_X, cursorY, 12, contentHeight, 6);
    ctx.fillStyle = accentColor;
    ctx.fill();

    
    ctx.font = `800 25px ${FONT_STACK}`;
    ctx.fillStyle = accentColor;
    ctx.fillText(badgeText, PADDING_X + innerPadX, cursorY + innerPadY);

    
    let textY = cursorY + innerPadY + badgeHeight + gapAfterBadge;
    textY = drawLines(
      valueLines,
      PADDING_X + innerPadX,
      textY,
      valueLineHeight,
      valueFont,
      '#FFFFFF'
    );

    
    if (subLines.length > 0) {
      textY += 8;
      drawLines(
        subLines,
        PADDING_X + innerPadX,
        textY,
        38,
        `800 34px ${FONT_STACK}`,
        '#F97316'
      );
    }

    cursorY += contentHeight + 28;
  };

  
  const primaryPoint =
    cardData.primaryMeetingPoint?.trim() || 'Belirtilmedi (Mahalle Toplanma Alanı)';
  const primaryLines = getWrappedLines(
    primaryPoint,
    CARD_WIDTH - 72,
    `800 38px ${FONT_STACK}`
  ).slice(0, 3);

  drawInfoSection({
    badgeText: '1. BULUŞMA NOKTASI (MAHALLE / TOPLANMA ALANI)',
    valueLines: primaryLines,
  });

  
  const secondaryPoint =
    cardData.secondaryMeetingPoint?.trim() || 'Belirtilmedi (Uzak Bölge Noktası)';
  const secondaryLines = getWrappedLines(
    secondaryPoint,
    CARD_WIDTH - 72,
    `800 36px ${FONT_STACK}`
  ).slice(0, 3);

  drawInfoSection({
    badgeText: '2. YEDEK BULUŞMA NOKTASI (UZAK NOKTA)',
    valueLines: secondaryLines,
    valueFont: `800 36px ${FONT_STACK}`,
    valueLineHeight: 46,
  });

  
  const contactName =
    cardData.outOfCityContactName?.trim() || 'İletişim Kişisi Girilmedi';
  const contactPhone =
    cardData.outOfCityContactPhone?.trim() || 'Telefon Numarası Girilmedi';

  const contactNameLines = getWrappedLines(
    contactName,
    CARD_WIDTH - 72,
    `800 38px ${FONT_STACK}`
  ).slice(0, 2);

  drawInfoSection({
    badgeText: 'ŞEHİR DIŞI ORTAK İLETİŞİM KİŞİSİ',
    valueLines: contactNameLines,
    subLines: [`TEL: ${contactPhone}`],
  });

  
  const FOOTER_RESERVED = 150;
  const remainingHeight = HEIGHT - FOOTER_RESERVED - cursorY;
  const members = Array.isArray(cardData.familyMembers)
    ? cardData.familyMembers
    : [];

  if (remainingHeight > 160) {
    drawRoundedRect(PADDING_X, cursorY, CARD_WIDTH, remainingHeight, 24);
    ctx.fillStyle = '#121212';
    ctx.fill();
    ctx.strokeStyle = '#262626';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Sol şerit
    drawRoundedRect(PADDING_X, cursorY, 12, remainingHeight, 6);
    ctx.fillStyle = '#F97316';
    ctx.fill();

    const innerX = PADDING_X + 36;
    let memberY = cursorY + 28;

    ctx.font = `800 25px ${FONT_STACK}`;
    ctx.fillStyle = '#F97316';
    ctx.fillText('AİLE BİREYLERİ VE KRİTİK SAĞLIK NOTLARI', innerX, memberY);
    memberY += 48;

    if (members.length === 0) {
      ctx.font = `600 30px ${FONT_STACK}`;
      ctx.fillStyle = '#A3A3A3';
      ctx.fillText('Henüz aile bireyi bilgisi eklenmedi.', innerX, memberY);
    } else {
      const maxMemberAreaY = cursorY + remainingHeight - 24;

      for (let i = 0; i < members.length; i++) {
        const m = members[i];
        const name = (m.name || `Birey ${i + 1}`).trim();
        const blood = (m.bloodType || m.bloodGroup || '').trim();
        const note = (m.medicalNote || m.notes || m.allergy || '').trim();

        const rowHeight = note ? 96 : 62;

        
        if (memberY + rowHeight > maxMemberAreaY) {
          const leftCount = members.length - i;
          ctx.font = `700 26px ${FONT_STACK}`;
          ctx.fillStyle = '#F97316';
          ctx.fillText(`+ ${leftCount} aile bireyi daha kayıtlı`, innerX, memberY);
          break;
        }

        
        drawRoundedRect(innerX, memberY, CARD_WIDTH - 68, rowHeight - 10, 14);
        ctx.fillStyle = '#000000';
        ctx.fill();

        // İsim
        ctx.font = `800 30px ${FONT_STACK}`;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(name, innerX + 20, memberY + 14);

        
        if (blood) {
          const badgeW = 128;
          const badgeH = 40;
          const badgeX = innerX + CARD_WIDTH - 68 - badgeW - 16;
          const badgeY = memberY + 10;

          drawRoundedRect(badgeX, badgeY, badgeW, badgeH, 10);
          ctx.fillStyle = '#450A0A';
          ctx.fill();
          ctx.strokeStyle = '#EF4444';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.textAlign = 'center';
          ctx.font = `900 24px ${FONT_STACK}`;
          ctx.fillStyle = '#FCA5A5';
          ctx.fillText(blood, badgeX + badgeW / 2, badgeY + 8);
          ctx.textAlign = 'left';
        }

        
        if (note) {
          const clippedNote =
            note.length > 52 ? `${note.slice(0, 49)}...` : note;
          ctx.font = `600 24px ${FONT_STACK}`;
          ctx.fillStyle = '#FDBA74';
          ctx.fillText(`Not: ${clippedNote}`, innerX + 20, memberY + 52);
        }

        memberY += rowHeight;
      }
    }
  }

  
  const footerY = HEIGHT - 118;
  ctx.fillStyle = '#121212';
  ctx.fillRect(0, footerY, WIDTH, 118);

  ctx.fillStyle = '#F97316';
  ctx.fillRect(0, footerY, WIDTH, 4);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 29px ${FONT_STACK}`;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(
    'İnternet ve GSM kesintisinde bu noktada buluşulacaktır.',
    WIDTH / 2,
    footerY + 60
  );

  
  const dataUrl = canvas.toDataURL('image/png');
  const downloadLink = document.createElement('a');
  downloadLink.href = dataUrl;
  downloadLink.download = 'acil-durum-bulusma-karti.png';

  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);

  return dataUrl;
}