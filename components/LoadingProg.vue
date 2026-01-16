        <template>
          <div v-if="loading" class="custom-loader">
            <!-- Your custom loader HTML/SVG/CSS here -->
            <div class="spinner"></div>
            <p>Loading...</p>
          </div>
        </template>

        <script setup>
        import { ref, watch } from 'vue';
        // import { useLoadingIndicator } from '#app'; // Correct import for useLoadingIndicator

        const nuxtApp = useNuxtApp();
        const loading = ref(false);

        watch(() => nuxtApp.isHydrating, (newValue) => {
          loading.value = newValue;
        });

        // You can also use useLoadingIndicator for more fine-grained control if needed
        // const indicator = useLoadingIndicator();
        // watch(() => indicator.value.progress, (newProgress) => {
        //   // Update your custom loader based on progress
        // });
        </script>

        <style scoped>
        .custom-loader {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(255, 255, 255, 0.8);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          z-index: 9999;
        }
        .spinner {
          /* Your spinner styles */
          border: 4px solid #f3f3f3;
          border-top: 4px solid #3498db;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        </style>