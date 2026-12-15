import React, { Children, PropsWithChildren } from 'react';

export type ShowProps = PropsWithChildren<{
  isTrue?: boolean;
}>;

/**
 * A component for conditional rendering
 *
 * Usage:
 *
 * complex condition:
 *
 * ```tsx
 * <Show>
 *   <Show.When isTrue={condition1}>
 *     <Text>Condition 1 is true</Text>
 *   </Show.When>
 *   <Show.When isTrue={condition2}>
 *     <Text>Condition 2 is true</Text>
 *   </Show.When>
 *   <Show.Else>
 *     <Text>All conditions are false</Text>
 *   </Show.Else>
 * </Show>
 * ```
 *
 * simple condition:
 *
 * ```tsx
 * <Show.When isTrue={condition}>
 *   <Text>Condition 1 is true</Text>
 * </Show.When>
 * ```
 */
const Show: React.FC<PropsWithChildren> & { When: React.FC<ShowProps> } & {
  Else: React.FC<PropsWithChildren>;
} = (props) => {
  let when: React.JSX.Element | null = null;
  let otherwise: React.JSX.Element | null = null;

  Children.forEach(props.children as React.JSX.Element, (children: React.JSX.Element | null) => {
    if (children?.props.isTrue === undefined) {
      otherwise = children;
    } else if (!when && children.props.isTrue) {
      when = children;
    }
  });

  return when ?? otherwise;
};

Show.When = function ShowWhen({ isTrue, children }) {
  return isTrue ? (children as React.JSX.Element) : null;
};
Show.When.displayName = 'Show.When';
Show.Else = function ShowElse({ children }) {
  return children as React.JSX.Element;
};
Show.Else.displayName = 'Show.Else';

export default Show;
