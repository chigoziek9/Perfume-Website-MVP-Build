import { useState, useEffect } from 'react';

export interface LoyaltyData {
  points: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  nextTier: string;
  pointsToNextTier: number;
}

export function useLoyalty() {
  const [loyaltyData, setLoyaltyData] = useState<LoyaltyData>({
    points: 0,
    tier: 'Bronze',
    nextTier: 'Silver',
    pointsToNextTier: 500
  });

  useEffect(() => {
    const saved = localStorage.getItem('loyalty');
    if (saved) {
      setLoyaltyData(JSON.parse(saved));
    }
  }, []);

  const addPoints = (amount: number) => {
    setLoyaltyData(prev => {
      const newPoints = prev.points + amount;
      let tier: LoyaltyData['tier'] = 'Bronze';
      let nextTier = 'Silver';
      let pointsToNextTier = 500;

      if (newPoints >= 2000) {
        tier = 'Platinum';
        nextTier = 'Platinum';
        pointsToNextTier = 0;
      } else if (newPoints >= 1000) {
        tier = 'Gold';
        nextTier = 'Platinum';
        pointsToNextTier = 2000 - newPoints;
      } else if (newPoints >= 500) {
        tier = 'Silver';
        nextTier = 'Gold';
        pointsToNextTier = 1000 - newPoints;
      } else {
        tier = 'Bronze';
        nextTier = 'Silver';
        pointsToNextTier = 500 - newPoints;
      }

      const newData = {
        points: newPoints,
        tier,
        nextTier,
        pointsToNextTier
      };

      localStorage.setItem('loyalty', JSON.stringify(newData));
      return newData;
    });
  };

  const redeemPoints = (amount: number) => {
    if (loyaltyData.points >= amount) {
      setLoyaltyData(prev => {
        const newData = { ...prev, points: prev.points - amount };
        localStorage.setItem('loyalty', JSON.stringify(newData));
        return newData;
      });
      return true;
    }
    return false;
  };

  return { loyaltyData, addPoints, redeemPoints };
}
