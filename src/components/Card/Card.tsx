import React from 'react';
import './Card.css';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * The visual style variant of the card
   * @default "default"
   */
  variant?: 'default' | 'elevated' | 'outlined' | 'flat';
  
  /**
   * Whether the card should have hover effects
   * @default true
   */
  hoverable?: boolean;
  
  /**
   * Whether the card is interactive/clickable
   * @default false
   */
  clickable?: boolean;
  
  /**
   * Custom padding size
   * @default "md"
   */
  padding?: 'sm' | 'md' | 'lg' | 'none';
  
  /**
   * Content of the card
   */
  children: React.ReactNode;
}

/**
 * Card Component
 * A flexible container component for grouping content
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'default',
      hoverable = true,
      clickable = false,
      padding = 'md',
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const baseClass = 'card';
    const variantClass = `card--${variant}`;
    const hoverClass = hoverable && !clickable ? 'card--hoverable' : '';
    const clickableClass = clickable ? 'card--clickable' : '';
    const paddingClass = `card--padding-${padding}`;

    const classes = [
      baseClass,
      variantClass,
      hoverClass,
      clickableClass,
      paddingClass,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

/**
 * CardHeader Component
 * Header section for a card
 */
export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className = '', children, ...props }, ref) => (
    <div ref={ref} className={`card__header ${className}`} {...props}>
      {children}
    </div>
  )
);

CardHeader.displayName = 'CardHeader';

/**
 * CardBody Component
 * Body section for a card
 */
export interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardBody = React.forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className = '', children, ...props }, ref) => (
    <div ref={ref} className={`card__body ${className}`} {...props}>
      {children}
    </div>
  )
);

CardBody.displayName = 'CardBody';

/**
 * CardFooter Component
 * Footer section for a card
 */
export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className = '', children, ...props }, ref) => (
    <div ref={ref} className={`card__footer ${className}`} {...props}>
      {children}
    </div>
  )
);

CardFooter.displayName = 'CardFooter';
