import {
  MenuToggle,
  MenuToggleElement,
  Select,
  SelectList,
  SelectOption,
  SelectOptionProps,
} from '@patternfly/react-core';
import React from 'react';
import { Schema } from '../logs.types';
import { TestIds } from '../test-ids';

type SchemaDropdownProps = {
  onSchemaSelected: ((schema: Schema) => void) | undefined;
  schema: Schema;
};

export const SchemaDropdown: React.FC<SchemaDropdownProps> = ({ onSchemaSelected, schema }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const onToggle = () => setIsOpen(!isOpen);
  const onSelect = (
    _: React.MouseEvent<Element, MouseEvent> | undefined,
    value: SelectOptionProps['value'] | undefined,
  ) => {
    if (value != schema) {
      onSchemaSelected?.(value as Schema);
    }
    setIsOpen(false);
  };

  const toggle = (toggleRef: React.Ref<MenuToggleElement>) => (
    <MenuToggle
      ref={toggleRef}
      onClick={onToggle}
      isExpanded={isOpen}
      data-test={TestIds.SchemaToggle}
    >
      {schema}
    </MenuToggle>
  );

  return (
    <Select
      id="logging-view-schema-dropdown"
      isOpen={isOpen}
      onSelect={onSelect}
      onOpenChange={(open) => setIsOpen(open)}
      toggle={toggle}
    >
      <SelectList>
        <SelectOption key={'otel'} value={Schema.otel} isSelected={schema === Schema.otel}>
          otel
        </SelectOption>
        <SelectOption key={'viaq'} value={Schema.viaq} isSelected={schema === Schema.viaq}>
          viaq
        </SelectOption>
      </SelectList>
    </Select>
  );
};
