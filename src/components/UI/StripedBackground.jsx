import React from 'react';

const StripedBackground = ({ 
  children, 
  variant = 'default',
  className = '' 
}) => {
  const variants = {
    default: "bg-[repeating-linear-gradient(0deg,transparent,transparent_18px,transparent_18px,black_20px,black_22px,transparent_22px,transparent_40px)]",
    subtle: "bg-[repeating-linear-gradient(0deg,transparent,transparent_16px,#e5e5e5_18px,#e5e5e5_20px,transparent_22px,transparent_38px)]",
    bold: "bg-[repeating-linear-gradient(0deg,transparent,transparent_14px,black_16px,black_18px,transparent_20px,transparent_34px)]",
    colored: "bg-[repeating-linear-gradient(0deg,transparent,transparent_18px,#3b82f6_20px,#3b82f6_22px,transparent_24px,transparent_40px)]",
    wave: "bg-[repeating-linear-gradient(0deg,transparent_0px,transparent_15px,black_17px,black_19px,transparent_21px,transparent_35px,transparent_35px,black_37px,black_39px,transparent_41px,transparent_55px)]",
    double: "bg-[repeating-linear-gradient(0deg,transparent,transparent_16px,black_18px,black_20px,transparent_22px,transparent_24px,black_26px,black_28px,transparent_30px,transparent_46px)]"
  };

  return (
    <div className={`min-h-screen bg-[length:100%_40px] ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
};

export default StripedBackground;

export const WavyStripedBackground = ({ 
  children, 
  variant = 'default',
  className = '',
  amplitude = 2, // amplitude des ondulations
  frequency = 20 // fréquence des ondulations
}) => {
  const generateWavePattern = (color = '#000') => {
    return `url("data:image/svg+xml,%3Csvg width='100' height='${frequency * 2}' viewBox='0 0 100 ${frequency * 2}' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,${frequency} Q25,${frequency - amplitude} 50,${frequency} T100,${frequency}' stroke='${encodeURIComponent(color)}' stroke-width='2' fill='none'/%3E%3C/svg%3E")`;
  };

  const variants = {
    default: {
      backgroundImage: generateWavePattern('#000'),
      backgroundSize: `100px ${frequency * 2}px`
    },
    subtle: {
      backgroundImage: generateWavePattern('#e5e5e5'),
      backgroundSize: `100px ${frequency * 2}px`
    },
    colored: {
      backgroundImage: generateWavePattern('#3b82f6'),
      backgroundSize: `100px ${frequency * 2}px`
    },
    red: {
      backgroundImage: generateWavePattern('#ef4444'),
      backgroundSize: `100px ${frequency * 2}px`
    }
  };

  return (
    <div 
      style={variants[variant]}
      className={`min-h-[100px] bg-repeat ${className}`}
    >
      {children}
    </div>
  );
};


export const SinusoidalStripedBackground = ({ 
  children, 
  variant = 'default',
  className = '' 
}) => {
  const variants = {
    // Effet sinusoïdal créé avec des dégradés multiples
    softWave: `
      bg-[length:100px_40px] 
      bg-[repeating-linear-gradient(0deg,
        transparent 0px, 
        transparent 8px,
        rgba(0,0,0,0.1) 10px,
        rgba(0,0,0,0.3) 12px,
        rgba(0,0,0,0.1) 14px,
        transparent 16px,
        transparent 40px
      )]
    `,
    mediumWave: `
      bg-[length:100px_30px]
      bg-[repeating-linear-gradient(0deg,
        transparent 0px,
        transparent 5px,
        black 7px,
        black 9px,
        transparent 11px,
        transparent 15px,
        black 17px,
        black 19px,
        transparent 21px,
        transparent 30px
      )]
    `,
    strongWave: `
      bg-[length:120px_25px]
      bg-[repeating-linear-gradient(0deg,
        transparent 0px,
        transparent 3px,
        black 6px,
        black 8px,
        transparent 10px,
        transparent 13px,
        black 16px,
        black 18px,
        transparent 20px,
        transparent 25px
      )]
    `,
    coloredWave: `
      bg-[length:80px_35px]
      bg-[repeating-linear-gradient(0deg,
        transparent 0px,
        transparent 7px,
        #3b82f6 10px,
        #3b82f6 13px,
        transparent 16px,
        transparent 35px
      )]
    `
  };

  return (
    <div className={`min-h-[100px] ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
};
