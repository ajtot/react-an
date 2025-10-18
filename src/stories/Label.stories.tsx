import type { Meta, StoryObj } from '@storybook/react';
import { AniLabel } from '@/components/Label';
import { AniSelect } from '@/components/Select';

/**
 * AniLabel is a text label component following the Animalia Design System.
 * It's primarily used for form field labels but can also be used for general text labels.
 *
 * ## Features
 * - Two types: basic (regular text) and field (bold for form labels)
 * - States: normal and disabled
 * - Optional required indicator with customizable text
 * - CSS variable-based theming
 * - Extends native HTML label element
 *
 * ## Usage
 * Use `type="field"` for form field labels and `type="basic"` for general labels.
 * Add `required` prop to show the required indicator.
 */
const meta = {
  title: 'Components/Ani Label',
  component: AniLabel,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['basic', 'field'],
      description: 'Label type - basic (regular) or field (bold for forms)',
    },
    state: {
      control: 'select',
      options: ['normal', 'disabled'],
      description: 'Label state',
    },
    required: {
      control: 'boolean',
      description: 'Show required indicator',
    },
    requiredText: {
      control: 'text',
      description: 'Custom required text',
    },
  },
} satisfies Meta<typeof AniLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default basic label
 */
export const Default: Story = {
  args: {
    children: 'Label',
    type: 'basic',
    state: 'normal',
  },
};

/**
 * Field label (bold, used for form fields)
 */
export const FieldLabel: Story = {
  args: {
    children: 'Label',
    type: 'field',
    state: 'normal',
  },
};

/**
 * Field label with required indicator
 */
export const FieldLabelRequired: Story = {
  args: {
    children: 'Label',
    type: 'field',
    required: true,
    state: 'normal',
  },
};

/**
 * Disabled basic label
 */
export const DisabledBasic: Story = {
  args: {
    children: 'Label',
    type: 'basic',
    state: 'disabled',
  },
};

/**
 * Disabled field label
 */
export const DisabledField: Story = {
  args: {
    children: 'Label',
    type: 'field',
    state: 'disabled',
  },
};

/**
 * Disabled field label with required indicator
 */
export const DisabledFieldRequired: Story = {
  args: {
    children: 'Label',
    type: 'field',
    required: true,
    state: 'disabled',
  },
};

/**
 * All label variants displayed together
 */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h3 className="mb-2 text-sm font-bold">Basic Labels</h3>
        <AniLabel type="basic" state="normal">
          Label
        </AniLabel>
        <AniLabel type="basic" state="disabled">
          Label
        </AniLabel>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="mb-2 text-sm font-bold">Field Labels (Normal)</h3>
        <AniLabel type="field" state="normal">
          Label
        </AniLabel>
        <AniLabel type="field" state="normal" required>
          Label
        </AniLabel>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="mb-2 text-sm font-bold">Field Labels (Disabled)</h3>
        <AniLabel type="field" state="disabled">
          Label
        </AniLabel>
        <AniLabel type="field" state="disabled" required>
          Label
        </AniLabel>
      </div>
    </div>
  ),
};

/**
 * Labels in a form context with inputs
 */
export const WithFormFields: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-6">
      <div className="flex flex-col gap-2">
        <AniLabel type="field" htmlFor="name">
          Nome
        </AniLabel>
        <Input id="name" placeholder="Digite seu nome" />
      </div>

      <div className="flex flex-col gap-2">
        <AniLabel type="field" htmlFor="email" required>
          Email
        </AniLabel>
        <Input id="email" type="email" placeholder="seu@email.com" />
      </div>

      <div className="flex flex-col gap-2">
        <AniLabel type="field" htmlFor="country">
          País
        </AniLabel>
        <AniSelect
          id="country"
          options={[
            { value: 'br', label: 'Brasil' },
            { value: 'pt', label: 'Portugal' },
            { value: 'us', label: 'Estados Unidos' },
          ]}
          placeholder="Selecione um país"
        />
      </div>

      <div className="flex flex-col gap-2">
        <AniLabel type="field" htmlFor="disabled-field" state="disabled">
          Campo Desabilitado
        </AniLabel>
      </div>
    </div>
  ),
};

/**
 * Custom required text
 */
export const CustomRequiredText: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <AniLabel type="field" required requiredText="(obrigatório)">
        Portuguese
      </AniLabel>
      <AniLabel type="field" required requiredText="(required)">
        English
      </AniLabel>
      <AniLabel type="field" required requiredText="(obligatorio)">
        Spanish
      </AniLabel>
      <AniLabel type="field" required requiredText="*">
        With Asterisk
      </AniLabel>
    </div>
  ),
};

/**
 * Typography comparison
 */
export const TypographyComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex gap-8">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase text-gray-500">Basic Type</p>
          <AniLabel type="basic" state="normal">
            Regular weight label
          </AniLabel>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase text-gray-500">Field Type</p>
          <AniLabel type="field" state="normal">
            Semibold weight label
          </AniLabel>
        </div>
      </div>

      <div className="flex gap-8">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase text-gray-500">Normal State</p>
          <AniLabel type="field" state="normal">
            Dark text color
          </AniLabel>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase text-gray-500">Disabled State</p>
          <AniLabel type="field" state="disabled">
            Gray text color
          </AniLabel>
        </div>
      </div>
    </div>
  ),
};

/**
 * Real-world form example
 */
export const RealWorldForm: Story = {
  render: () => (
    <div className="w-96 rounded-lg bg-gray-50 p-6">
      <h2 className="mb-6 text-xl font-bold">Cadastro de Usuário</h2>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <AniLabel type="field" htmlFor="fullname" required>
            Nome completo
          </AniLabel>
        </div>

        <div className="flex flex-col gap-2">
          <AniLabel type="field" htmlFor="user-email" required>
            Email
          </AniLabel>
        </div>

        <div className="flex flex-col gap-2">
          <AniLabel type="field" htmlFor="phone">
            Telefone
          </AniLabel>
          <p className="text-xs text-gray-500">Campo opcional</p>
        </div>

        <div className="flex flex-col gap-2">
          <AniLabel type="field" htmlFor="role" required>
            Cargo
          </AniLabel>
          <AniSelect
            id="role"
            options={[
              { value: 'dev', label: 'Desenvolvedor' },
              { value: 'designer', label: 'Designer' },
              { value: 'manager', label: 'Gerente' },
            ]}
            placeholder="Selecione o cargo"
          />
        </div>

        <button className="mt-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
          Cadastrar
        </button>
      </div>
    </div>
  ),
};
