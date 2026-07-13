<template>
  <div class="wi-profile-photo wi-color-primary">
    <a class="wi-flex wi-flex-column wi-align-center" @click="openImageInput">
      <div class="wi-photo wi-flex wi-align-e" :style="`background-image: url('${ profilePicURL }');`">
        <div class="upload-photo wi-flex wi-justify-center wi-align-center">
          <wi-icon height="16px" width="16px" class="add-photo" icon="add-photo"></wi-icon>
        </div>
      </div>
      <div class="wi-color-primary wi-none">
        <ion-label class="custom-label wi-color-primary" position="stacked text-center"></ion-label>
        <input type="file" accept=".pdf,.jpg,.jpeg" class="custom-input" ref="imageInput" @change="handleImageChange"/>
      </div>
    </a>
  </div>
</template>

<script setup lang="ts">
import useVuelidate from '@vuelidate/core';
import { useStore } from 'vuex';
import { ref , reactive} from 'vue';
import authEnums from '@/modules/auth/store/enums';
import profileEnums from '@/modules/profile/store/enums';
import { RootState } from '@/core/store';
import { required } from '@vuelidate/validators';
import { computed, onMounted } from 'vue';
import { getEnvData } from '@/core/helpers';
// import { userAgent } from '@googlemaps/google-maps-services-js';

const store = useStore<RootState>();
const profilePickBaseURL = computed(() => getEnvData('VUE_APP_API_PHOTO'));
const imageInput = ref();
const profile = computed(() => store.getters[authEnums.namespaced.GETTERS.GetAuthUser])
const profilePicURL = computed(() => profilePickBaseURL.value + profile.value.profile_pic)

const state = reactive({
  profile_pic: ""
});

const rules = {
  profile_pic: { required },
};

const v$ = useVuelidate(rules, state);

const saveProfilePic = (newProfilePic: string, name: string) => {
  store.dispatch(authEnums.namespaced.ACTIONS.SetProfilePic, {
    profile_pic_name: name,
    profile_pic: newProfilePic
  });
};

const handleImageChange = (event: Event) => {
  const fileInput = event?.target as HTMLInputElement;
  const file = fileInput?.files[0];

  // Verifica se è stato selezionato un file
  if (file) {
    const allowedExtensions = ['.pdf', '.png', '.jpeg', '.jpg'];

    // Verifica l'estensione del file
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    if (allowedExtensions.includes(fileExtension)) {
      const reader = new FileReader();

      reader.onload = () => {
        const base64String = reader.result?.toString().split(',')[1];
        if (base64String) {
          state.profile_pic = base64String ?? '';
          saveProfilePic(base64String, file.name);
        }
        console.log("File in base64:", state?.profile_pic);
      };

      reader.readAsDataURL(file);
    } else {
      // File con estensione non consentita, invalida il campo e mostra un messaggio di errore
      v$.value?.profile_pic.$touch();
      v$.value.profile_pic.$errors.push({
        $uid: 'file-type-error', $message: 'Formato del file non consentito. Sono ammessi solo file PDF, PNG, JPEG e JPG.',
        $propertyPath: '',
        $property: '',
        $validator: '',
        $params: {},
        $pending: false,
        $response: undefined
      });
    }
  }
};

const openImageInput = () => {
  console.log(imageInput.value);
  if (imageInput.value) {
    imageInput.value.click();
  }
};
</script>


<style lang="scss" scoped>
.wi-profile {
  &-items {
    margin-bottom: 16px;
    &-phone {
      min-height: 41px;
    }
  }
}

.wi-profile-photo{
  display: flex;;
  flex-direction: column;
  align-items: center;
  justify-content: center
}

.wi-photo{
  width: 100px;
  height: 100px;
  background: grey;
  border-radius: 1rem;
  margin-bottom: 1rem;
  background-size: cover;
}

.custom-input {
  display: none;
}

.custom-label::after {
  content: "Cambia un immagine";
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  text-align: center;
}

.custom-label:hover {
  text-decoration: none;
}

.upload-photo{
  width: 100%;
  height: 3vh;
  background-color: black;
  border-radius: 0 0 1rem 1rem ;
  opacity: 0.8;
}

.add-photo{
  color: black
}

</style>
