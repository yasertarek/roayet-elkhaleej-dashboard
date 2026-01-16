<template>
    <Form class="space-y-4 md:space-y-6">
      <div
        v-for="field in schema.fields" :key="field.name">
        <label :for="field.name" class="block mb-2 text-sm font-medium text-gray-600">{{ field.label }}</label>
        <Field :as="field.as" :id="field.name" :name="field.name" class="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-300 focus:border-primary-600 block w-full p-2.5" />
      </div>
      <button>Submit</button>
    </Form>
  </template>
  <script>
  import { Form, Field } from 'vee-validate';
  export default {
    name: 'DynamicForm',
    components: {
      Form,
      Field,
    },
    props: {
      schema: {
        type: Object,
        required: true,
      },
    },
  };
  </script>